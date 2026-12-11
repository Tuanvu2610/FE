import {useEffect, useState} from "react";
import LeagueNavBar from "./components/LeagueNavBar";
import Sidebar from "./components/Sidebar";
import StoryCarousel from "./components/StoryCarousel";
import PostComposer from "./components/PostComposer";
import PostCard from "./components/PostCard";
import {hotTags, leagues, menuItems, stories} from "./data/mockData";
import type {Author, Post} from "./types";
import "./ThichBongDaPage.css";

const CURRENT_AUTHOR: Author = {id: "me", name: "Bạn"};
const SITE_AUTHOR: Author = {
    id: "24h",
    name: "24h.com.vn",
    avatar: "https://icdn.24h.com.vn/images/2023/logo-24h-new.svg",
};
const API_URL = "http://localhost:4000/api/bongda";

interface RssItem {
    title: string;
    link: string;
    description: string;
    pubDate: string;
    image: string;
}

const toTimeAgo = (pubDate: string) => {
    const minutes = Math.floor((Date.now() - new Date(pubDate).getTime()) / 60000);
    if (minutes < 1) return "Vừa xong";
    if (minutes < 60) return `${minutes} phút trước`;
    if (minutes < 1440) return `${Math.floor(minutes / 60)} giờ trước`;
    return `${Math.floor(minutes / 1440)} ngày trước`;
};
export default function ThichBongDaPage() {
    const [postList, setPostList] = useState<Post[]>([]);

    useEffect(() => {
        fetch(API_URL)
            .then((res) => res.json())
            .then((json) => {
                const items: RssItem[] = json.data ?? [];
                setPostList(
                    items.map((item, i) => ({
                        id: `rss-${i}`,
                        author: SITE_AUTHOR,
                        timeAgo: toTimeAgo(item.pubDate),
                        title: item.title,
                        paragraphs: item.description ? [item.description] : [],
                        images: item.image ? [item.image] : [],
                        link: item.link,
                    }))
                );
            })
            .catch((err) => console.error("Lỗi tải tin bóng đá:", err));
    }, []);

    const handleCreatePost = (title: string, content: string) => {
        const newPost: Post = {
            id: `p-${Date.now()}`,
            author: CURRENT_AUTHOR,
            timeAgo: "Vừa xong",
            title,
            paragraphs: content
                .split("\n")
                .map((line) => line.trim())
                .filter(Boolean),
            images: [],
        };
        setPostList((prev) => [newPost, ...prev]);
    };

    return (
        <div className="tt-page">
            <LeagueNavBar leagues={leagues}/>

            <div className="tt-layout">
                <aside className="tt-left">
                    <Sidebar menuItems={menuItems} hotTags={hotTags}/>
                </aside>

                <main className="tt-center">
                    <StoryCarousel stories={stories}/>
                    <PostComposer author={CURRENT_AUTHOR} onSubmit={handleCreatePost}/>
                    {postList.map((post) => (
                        <PostCard key={post.id} post={post}/>
                    ))}
                </main>

                <aside className="tt-right">
                    <div className="tt-placeholder">Chia sẻ nổi bật</div>
                </aside>
            </div>
        </div>
    );
}