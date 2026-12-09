import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Article, ArticleBlock } from "../../component/home/ArticleCard";

interface ArticleResponse {
    success: boolean;
    total: number;
    data: Article[];
}
interface DetailResponse {
    success: boolean;
    data: {
        title: string;
        description: string;
        pubDate: string;
        image: string;
        blocks: ArticleBlock[];
    };
}

interface FetchArticleParams {
    source: string;
    link: string;
}

interface ArticleState {
    article: Article | null;
    loading: boolean;
    error: string | null;
}

const initialState: ArticleState = {
    article: null,
    loading: false,
    error: null
};

export const fetchArticle = createAsyncThunk<
    Article,
    FetchArticleParams,
    { rejectValue: string }
>(
    "article/fetchArticle",
    async ({ source, link }, { rejectWithValue }) => {
        try {
            const detail = await axios.get<DetailResponse>("/api/article-detail", {
                params: { link },
                timeout: 45000
            });

            const d = detail.data.data;

            if (detail.data.success && d?.blocks?.length) {
                return {
                    title: d.title,
                    link,
                    description: d.description,
                    pubDate: d.pubDate,
                    content: "",
                    blocks: d.blocks,
                    source
                };
            }
        } catch (error) {
            console.warn("Playwright detail failed, dùng RSS dự phòng:", error);
        }

        try {
            const response = await axios.get<ArticleResponse>(
                `/api/${encodeURIComponent(source)}`
            );

            if (!response.data.success || !Array.isArray(response.data.data)) {
                return rejectWithValue("Dữ liệu bài báo không hợp lệ.");
            }

            const foundArticle = response.data.data.find(
                (item) => item.link === link
            );

            if (!foundArticle) {
                return rejectWithValue("Không tìm thấy bài báo.");
            }

            return {
                ...foundArticle,
                source
            };

        } catch {
            return rejectWithValue(
                "Không thể tải bài báo. Vui lòng thử lại."
            );
        }
    }
);

const articleSlice = createSlice({
    name: "article",
    initialState,
    reducers: {
        clearArticle: (state) => {
            state.article = null;
            state.error = null;
            state.loading = false;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchArticle.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.article = null;
            })
            .addCase(fetchArticle.fulfilled, (state, action) => {
                state.loading = false;
                state.article = action.payload;
            })
            .addCase(fetchArticle.rejected, (state, action) => {
                state.loading = false;
                state.error =
                    action.payload || "Đã xảy ra lỗi khi tải bài báo.";
            });
    }
});

export const { clearArticle } = articleSlice.actions;

export default articleSlice.reducer;
