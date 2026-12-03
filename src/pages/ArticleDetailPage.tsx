import { useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import type { RootState, AppDispatch } from "../store/store";
import { fetchArticle } from "../store/slice/ArticleSlice";

import ArticleDetail from "../component/home/ArticleDetail";
import "../styles/ArticleDetailPage.css";

function ArticleDetailPage() {

    const [searchParams] = useSearchParams();
    const source = searchParams.get("source") || "";
    const link = searchParams.get("link") || "";
    const dispatch = useDispatch<AppDispatch>();
    const { article, loading, error } = useSelector(
        (state: RootState) => state.article
    );

    useEffect(() => {
        if (source && link) {
            dispatch(fetchArticle({ source, link }));
        }
    }, [dispatch, source, link]);

    if (!source || !link) {
        return (
            <div className="article-detail-page">
                <p>Đường dẫn bài báo không hợp lệ.</p>
                <Link to="/">Quay lại trang chủ</Link>
            </div>
        );
    }

    return (
        <div className="article-detail-page">

            <div className="article-detail-breadcrumb">
                <Link to="/">Trang chủ</Link>
                <span>›</span>
                <span>Chi tiết bài báo</span>
            </div>

            {loading && (
                <div className="article-loading">
                    Đang tải bài báo...
                </div>
            )}

            {error && (
                <div className="article-error">
                    <p>{error}</p>
                    <button
                        onClick={() =>
                            dispatch(fetchArticle({ source, link }))
                        }
                    >
                        Thử lại
                    </button>
                </div>
            )}

            {!loading && !error && article && (
                <ArticleDetail article={article} />
            )}

        </div>
    );
}

export default ArticleDetailPage;
