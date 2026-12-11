import Parser from "rss-parser";
import rssSources from "../config/rssSources.js";

const parser = new Parser();
const extractImage = (item) => {
    if (item.enclosure?.url) return item.enclosure.url;
    const html = item["content:encoded"] || item.content || "";
    const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
    return match ? match[1] : "";
};

export async function getNews(category) {
    const rssUrl = rssSources[category];

    if (!rssUrl) {
        throw new Error("Không tìm thấy RSS");
    }

    const feed = await parser.parseURL(rssUrl);

    return feed.items.map(item => ({
        title: item.title,
        link: item.link,
        description: item.contentSnippet,
        pubDate: item.pubDate,
        content: item["content:encoded"] || item.content,
        image: extractImage(item)
    }));
}

export async function getAllNews() {
    const categories = Object.keys(rssSources);
    const all = [];

    for (const category of categories) {
        try {
            const news = await getNews(category);
            all.push(...news);
        } catch (error) {
            console.log(error);
        }
    }
    return Array.from(
        new Map(all.map(item => [item.link, item])).values()
    );
}