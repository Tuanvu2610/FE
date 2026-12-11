import {useEffect, useMemo} from "react";
import type { Article } from "./ArticleCard";
import { getArticleImage } from "../../utils/articleImage";
import "../../styles/ArticleDetail.css";
import {useHistoryArticles} from "../../hooks/useHistoryArticles.tsx";
import {useSavedArticles} from "../../hooks/useSavedArticles.tsx";

interface ArticleDetailProps {
    article: Article;
    hideImgae?: boolean;
}

function ArticleDetail({ article, hideImgae }: ArticleDetailProps) {

    const paragraphs = useMemo(() => {
        const doc = new DOMParser().parseFromString(
            article.content || "",
            "text/html"
        );

        doc.querySelectorAll("script, style, iframe").forEach((element) => {
            element.remove();
        });

        const contentParagraphs = Array.from(
            doc.querySelectorAll("p")
        )
            .map((element) => element.textContent?.trim() || "")
            .filter(Boolean);

        if (contentParagraphs.length > 0) {
            return contentParagraphs;
        }

        const text = doc.body.textContent?.trim() || article.description;

        return text
            .split(/\n+/)
            .map((item) => item.trim())
            .filter(Boolean);

    }, [article.content, article.description]);

    const image = getArticleImage(article.content);
    const hasFullContent = !!article.blocks?.length;

    const formattedDate = article.pubDate
        ? new Date(article.pubDate).toLocaleString("vi-VN", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        })
        : "";
    const { user, isSaved, saveArticle } = useSavedArticles();
    const handleClick = () => {
        if (!user) {
            alert("Vui lòng đăng nhập để lưu bài");
            return;
        }
        saveArticle(article);
    };
    const {saveHistoryArticle } = useHistoryArticles();
    useEffect(() => {
        saveHistoryArticle(article);
    }, [article, saveHistoryArticle]);
    return (
        <article className="article-detail">

            <h1 className="article-detail-title">
                {article.title}
            </h1>

            <div className="article-detail-meta">
                <div>
                    <span>24h</span>
                    {formattedDate && <span>{formattedDate}</span>}
                </div>
                <div className="article-detail-btn">
                    <button onClick={handleClick} className="detail-btn-save">
                        {isSaved(article.link) ? (
                            <i className="fa-solid fa-bookmark"></i>
                        ):(
                            <i className="fa-regular fa-bookmark"></i>
                        )}
                        Lưu
                    </button>
                    <button className="detail-btn-share"><i className="fa-solid fa-share"></i> Share</button>
                </div>
            </div>

            {!hideImgae && !hasFullContent && image && (
                <img
                    className="article-detail-image"
                    src={image}
                    alt={article.title}
                />
            )}

            {article.description && (
                <p className="article-detail-description">
                    {article.description}
                </p>
            )}

            <div className="article-detail-content">
                {hasFullContent
                    ? article.blocks!.map((block, index) => {
                        switch (block.type) {
                            case "img":
                                return (
                                    <figure key={index} className="article-detail-figure">
                                        <img
                                            src={block.src}
                                            alt={block.alt || article.title}
                                            loading="lazy"
                                            referrerPolicy="no-referrer"
                                        />
                                    </figure>
                                );
                            case "caption":
                                return (
                                    <p key={index} className="article-detail-caption">
                                        <em>{block.text}</em>
                                    </p>
                                );
                            case "h2":
                                return <h2 key={index}>{block.text}</h2>;
                            case "h3":
                                return <h3 key={index}>{block.text}</h3>;
                            case "h4":
                                return <h4 key={index}>{block.text}</h4>;
                            default:
                                return <p key={index}>{block.text}</p>;
                        }
                    })
                    : paragraphs.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
            </div>

            <div className="article-detail-source">
                Nguồn: 24h.com.vn
            </div>
        </article>
    );
}

export default ArticleDetail;
