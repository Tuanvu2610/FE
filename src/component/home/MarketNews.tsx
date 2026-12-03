import { Link } from "react-router-dom";
import VideoIcon from "./VideoIcon.tsx";
import "../../styles/MarketNews.css";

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

const MarketNews = ({ article }: ArticleCardProps) => {

    const detailUrl = `/chi-tiet-bai-bao?source=${encodeURIComponent(
        article.source || "trangchu"
    )}&link=${encodeURIComponent(article.link)}`;

    const getImageUrl = (content: string) => {
        const doc = new DOMParser().parseFromString(content, "text/html");
        return doc.querySelector("img")?.src || "";
    };

    return (
        <Link to={detailUrl} className="market-news-link">
            <article className="card-market">
                <div className="imageBox-market">
                    <img
                        src={getImageUrl(article.content)}
                        alt={article.title}
                        className="image-market"
                    />

                    {article.hasVideo && (
                        <div className="videoIcon-market">
                            <VideoIcon />
                        </div>
                    )}
                </div>

                <div>
                    <h3 className="title-market">
                        {article.title}
                    </h3>

                    <p className="description-market">
                        {article.description}
                    </p>
                </div>
            </article>
        </Link>
    );
};

export default MarketNews;
