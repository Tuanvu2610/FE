import { Link } from "react-router-dom";
import VideoIcon from "./VideoIcon.tsx";
import "../../styles/updateNews.css";

interface Article {
    title: string;
    link: string;
    description: string;
    pubDate: string;
    content: string;
    hasVideo?: boolean;
    source?: string;
}

interface ArticleCardProps {
    article: Article;
}

const NewsUpdate = ({ article }: ArticleCardProps) => {

    const detailUrl = `/chi-tiet-bai-bao?source=${encodeURIComponent(
        article.source || "trangchu"
    )}&link=${encodeURIComponent(article.link)}`;

    const getImageUrl = (content: string) => {
        const doc = new DOMParser().parseFromString(content, "text/html");
        return doc.querySelector("img")?.src || "";
    };

    return (
        <Link to={detailUrl} className="news-update-link">
            <article className="card-update">
                <div className="imageBox-update">
                    <img
                        src={getImageUrl(article.content)}
                        alt={article.title}
                        className="image-update"
                    />

                    {article.hasVideo && (
                        <div className="videoIcon-update">
                            <VideoIcon />
                        </div>
                    )}
                </div>

                <div>
                    <h3 className="title-update">
                        {article.title}
                    </h3>

                    <p className="description-update">
                        {article.description}
                    </p>
                </div>
            </article>
        </Link>
    );
};

export default NewsUpdate;
