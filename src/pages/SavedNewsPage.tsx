import { useState } from "react";
import "../styles/SavedNews.css";
import NewsUpdate from "../component/home/NewsUpdate.tsx";
import type {Article} from "../component/home/ArticleCard.tsx";

const SavedNewsPage = () => {
    const user = JSON.parse(
        localStorage.getItem("user") || "{}"
    );
    const [savedNews, setSavedNews] = useState<Article[]>(() => {
        return JSON.parse(localStorage.getItem(`user_${user.id}`) || "[]");
    });

    const handleRemove = (link: string) => {
        const updatedNews = savedNews.filter(
            (article) => article.link !== link
        );
        setSavedNews(updatedNews);
        localStorage.setItem(`user_${user.id}`, JSON.stringify(updatedNews));
    };

    const handleRemoveAll = () => {
        setSavedNews([]);
        localStorage.setItem(`user_${user.id}`, JSON.stringify([]));
    };

    return (
        <div className="saved-news">
            <h2>Tin bài đã lưu</h2>
            <button className="cancel-news" onClick={handleRemoveAll}>
                Bỏ lưu toàn bộ bài viết
            </button>
            <div className="saved-news-list">
                {savedNews.length > 0 ? (
                    savedNews.map((article) => (
                        <div className="saved-news-item" key={article.link}>
                            <NewsUpdate article={article} />
                            <button onClick={() => handleRemove(article.link)}>
                                Bỏ lưu bài
                            </button>
                        </div>
                    ))
                ) : (
                    <p>Bạn chưa lưu bài viết nào.</p>
                )}
            </div>
        </div>
    );
};

export default SavedNewsPage;