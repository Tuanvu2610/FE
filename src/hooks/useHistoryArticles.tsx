import { useCallback } from "react";
import useSimpleStorage from "./useSimpleStorage";
import type {Article} from "../component/home/ArticleCard.tsx";

export function useHistoryArticles() {
    const userHis = JSON.parse(localStorage.getItem("user") || "null");
    const key = userHis ? `user_his_${userHis.id}` : "user_guest";

    const [_, setHisory] = useSimpleStorage(key, []);

    const saveHistoryArticle = useCallback(
        (article: Article) => {
            setHisory((prev: any) =>
                prev.some((a: any) => a.link === article.link)
                    ? prev : [...prev, { ...article, savedAt: Date.now() }]
            );
        },
        [setHisory]
    );

    return {saveHistoryArticle };
}