import { useMemo } from "react";
import type { Article } from "./ArticleCard";
import { getArticleImage } from "../../utils/articleImage";
import "../../styles/ArticleDetail.css";

interface ArticleDetailProps {
    article: Article;
}

function ArticleDetail({ article }: ArticleDetailProps) {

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

    const formattedDate = article.pubDate
        ? new Date(article.pubDate).toLocaleString("vi-VN", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        })
        : "";

    return (
        <article className="article-detail">

            <h1 className="article-detail-title">
                {article.title}
            </h1>

            <div className="article-detail-meta">
                <span>24h</span>
                {formattedDate && <span>{formattedDate}</span>}
            </div>

            {image && (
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
                {paragraphs.map((paragraph, index) => (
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
