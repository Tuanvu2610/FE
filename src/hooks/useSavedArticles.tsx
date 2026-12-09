import { useCallback } from "react";
import useSimpleStorage from "./useSimpleStorage";
import type {Article} from "../component/home/ArticleCard.tsx";

export function useSavedArticles() {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const key = user ? `user_${user.id}` : "user_guest";

    const [saved, setSaved] = useSimpleStorage(key, []);

    const isSaved = useCallback(
        (link: string) => saved.some((a) => a.link === link),
        [saved]
    );

    const saveArticle = useCallback(
        (article: Article) => {
            setSaved((prev) =>
                prev.some((a) => a.link === article.link)
                    ? prev.filter((a) => a.link !== article.link)
                    : [...prev, { ...article, savedAt: Date.now() }]
            );
        },
        [setSaved]
    );

    return { user, saved, isSaved, saveArticle };
}