import { chromium } from "playwright";

const CONTENT_SELECTORS = [
    "#article_body",
    ".cate-24h-foot-arti-deta-content",
    "article .content-detail",
    "article"
];

const NOISE_SELECTORS = [
    "script", "style", "iframe", "noscript", "form", "button",
    "[class*='banner']", "[class*='adv']", "[id*='adv']",
    "[class*='lienquan']", "[class*='related']", "[class*='share']",
    "[class*='comment']", "[class*='tags']"
];

const CAPTION_SELECTOR = "figcaption, .img_chu_thich";

const CACHE_TTL = 30 * 60 * 1000;
const MAX_CACHE = 200;
const MAX_CONCURRENT = 3;
const NAV_TIMEOUT = 20000;

const cache = new Map();
const inflight = new Map();
let browserPromise = null;
let active = 0;
const waiting = [];

class ArticleError extends Error {
    constructor(message, status = 500) {
        super(message);
        this.status = status;
    }
}

const isSiteHost = (host) => host === "24h.com.vn" || host.endsWith(".24h.com.vn");

const hostOf = (url) => {
    try {
        return new URL(url).hostname;
    } catch {
        return "";
    }
};

function assertAllowed(rawUrl) {
    let u;
    try {
        u = new URL(rawUrl);
    } catch {
        throw new ArticleError("Link không hợp lệ", 400);
    }
    if (!["http:", "https:"].includes(u.protocol) || !isSiteHost(u.hostname)) {
        throw new ArticleError("Chỉ hỗ trợ link của 24h.com.vn", 400);
    }
}

async function getBrowser() {
    if (browserPromise) {
        const existing = await browserPromise.catch(() => null);
        if (existing && existing.isConnected()) return existing;
    }
    browserPromise = chromium.launch({ headless: true });
    return browserPromise;
}

export async function closeBrowser() {
    if (!browserPromise) return;
    const browser = await browserPromise.catch(() => null);
    browserPromise = null;
    if (browser) await browser.close().catch(() => {});
}

async function acquire() {
    if (active < MAX_CONCURRENT) {
        active++;
        return;
    }
    await new Promise((resolve) => waiting.push(resolve));
}

function release() {
    const next = waiting.shift();
    if (next) next();
    else active--;
}

function setCache(link, data) {
    if (cache.size >= MAX_CACHE) {
        cache.delete(cache.keys().next().value);
    }
    cache.set(link, { expires: Date.now() + CACHE_TTL, data });
}

async function scrape(link) {
    const browser = await getBrowser();
    const context = await browser.newContext({
        locale: "vi-VN",
        viewport: { width: 1366, height: 900 },
        userAgent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
            "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    });

    try {
        await context.route("**/*", (route) => {
            const req = route.request();
            const type = req.resourceType();
            if (["image", "media", "font", "stylesheet"].includes(type)) {
                return route.abort();
            }
            if (type === "script" && !isSiteHost(hostOf(req.url()))) {
                return route.abort();
            }
            return route.continue();
        });

        const page = await context.newPage();
        page.setDefaultNavigationTimeout(NAV_TIMEOUT);

        await page.goto(link, { waitUntil: "domcontentloaded" });
        assertAllowed(page.url());

        await page
            .waitForSelector(CONTENT_SELECTORS.join(", "), { timeout: 10000 })
            .catch(() => {
                throw new ArticleError("Không tìm thấy vùng nội dung bài viết", 502);
            });

        const result = await page.evaluate(
            ({ selectors, noise, captionSel }) => {
                const container = selectors
                    .map((s) => document.querySelector(s))
                    .find(Boolean);
                if (!container) return null;

                const meta = (name) =>
                    document
                        .querySelector(`meta[name="${name}"], meta[property="${name}"]`)
                        ?.content?.trim() || "";

                const clone = container.cloneNode(true);
                clone.querySelectorAll(noise.join(",")).forEach((el) => el.remove());

                const clean = (text) => (text || "").replace(/\s+/g, " ").trim();
                const blocks = [];
                const seenImages = new Set();
                let lastText = "";

                clone
                    .querySelectorAll(`p, h2, h3, h4, img, ${captionSel}`)
                    .forEach((el) => {
                        const tag = el.tagName.toLowerCase();

                        if (tag === "img") {
                            const raw =
                                el.getAttribute("data-original") ||
                                el.getAttribute("data-src") ||
                                el.getAttribute("data-lazy-src") ||
                                el.getAttribute("src") ||
                                "";
                            if (!raw || raw.startsWith("data:") || raw.endsWith(".svg")) return;
                            let src;
                            try {
                                src = new URL(raw, location.href).href;
                            } catch {
                                return;
                            }
                            if (seenImages.has(src)) return;
                            seenImages.add(src);
                            blocks.push({ type: "img", src, alt: clean(el.getAttribute("alt")) });
                            return;
                        }

                        const text = clean(el.textContent);
                        if (!text || text === lastText) return;

                        if (el.matches(captionSel)) {
                            blocks.push({ type: "caption", text });
                        } else if (el.closest(captionSel)) {
                            return;
                        } else if (tag === "p") {
                            if (/^(xem|đọc) thêm/i.test(text)) return;
                            blocks.push({ type: "p", text });
                        } else {
                            blocks.push({ type: tag, text });
                        }
                        lastText = text;
                    });

                return {
                    title: clean(document.querySelector("h1")?.textContent) || meta("og:title"),
                    description: meta("description") || meta("og:description"),
                    pubDate: meta("pubdate") || meta("article:published_time"),
                    image: meta("og:image"),
                    blocks
                };
            },
            {
                selectors: CONTENT_SELECTORS,
                noise: NOISE_SELECTORS,
                captionSel: CAPTION_SELECTOR
            }
        );

        if (!result || result.blocks.length === 0) {
            throw new ArticleError("Không trích xuất được nội dung bài viết", 502);
        }

        return { ...result, link };
    } finally {
        await context.close().catch(() => {});
    }
}

export async function getArticleDetail(link) {
    assertAllowed(link);

    const cached = cache.get(link);
    if (cached && cached.expires > Date.now()) return cached.data;

    if (inflight.has(link)) return inflight.get(link);

    const task = (async () => {
        await acquire();
        try {
            const data = await scrape(link);
            setCache(link, data);
            return data;
        } finally {
            release();
        }
    })().finally(() => inflight.delete(link));

    inflight.set(link, task);
    return task;
}