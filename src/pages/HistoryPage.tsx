import { useState } from "react";
import "../styles/SavedNews.css";
import NewsUpdate from "../component/home/NewsUpdate.tsx";
import type {Article} from "../component/home/ArticleCard.tsx";

const HistoryPage = () => {
    const user = JSON.parse(
        localStorage.getItem("user") || "{}"
    );
    const [historyNews, setHistoryNews] = useState<Article[]>(() => {
        return JSON.parse(localStorage.getItem(`user_his_${user.id}`) || "[]").sort(
            (a: any, b: any) => b.savedAt - a.savedAt
        );
    });

    const handleRemoveAll = () => {
        setHistoryNews([]);
        localStorage.setItem(`user_his_${user.id}`, JSON.stringify([]));
    };

    return (
        <div className="saved-news">
            <h2>Tin bài đã xem</h2>
            <button className="cancel-news" onClick={handleRemoveAll}>
              Xóa toàn bộ lịch sử đã xem
            </button>
            <div className="saved-news-list">
                {historyNews.length > 0 ? (
                    historyNews.map((article) => (
                        <div className="saved-news-item" key={article.link}>
                            <NewsUpdate key={article.link} article={article}/>
                        </div>
                    ))
                ) : (
                    <p>Bạn chưa xem bài viết nào.</p>
                )}
            </div>
        </div>
    );
};

export default HistoryPage;