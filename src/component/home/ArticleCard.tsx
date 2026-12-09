import { Link } from "react-router-dom";
import VideoIcon from "./VideoIcon";
import "../../styles/ArticleCard.css";

export type ArticleBlock =
    | { type: "p" | "h2" | "h3" | "h4" | "caption"; text: string }
    | { type: "img"; src: string; alt?: string };

export interface Article {
    title: string;
    link: string;
    description: string;
    pubDate: string;
    content: string;
    hasVideo?: boolean;
    source?: string;
    blocks?: ArticleBlock[];
}

const getImageUrl = (content: string) => {
    const doc = new DOMParser().parseFromString(content, "text/html");
    return doc.querySelector("img")?.src || "";
};

interface ArticleCardProps {
    article: Article;
}

function ArticleCard({ article }: ArticleCardProps) {
    const detailUrl = `/chi-tiet-bai-bao?source=${encodeURIComponent(
        article.source || "trangchu"
    )}&link=${encodeURIComponent(article.link)}`;

    return (
        <Link to={detailUrl} className="article-card-link">
            <article className="card">
                <div className="imageBox">
                    <img
                        src={getImageUrl(article.content)}
                        alt={article.title}
                        className="image"
                    />

                    {article.hasVideo && (
                        <div className="videoIcon">
                            <VideoIcon />
                        </div>
                    )}
                </div>

                <h3 className="title">
                    {article.title}
                </h3>

                <p className="summary">
                    {article.description}
                </p>
            </article>
        </Link>
    );
}

export default ArticleCard;
