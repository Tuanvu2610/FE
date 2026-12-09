import {useState} from "react";
import LeagueNavBar from "./components/LeagueNavBar";
import Sidebar from "./components/Sidebar";
import StoryCarousel from "./components/StoryCarousel";
import PostComposer from "./components/PostComposer";
import PostCard from "./components/PostCard";
import {hotTags, leagues, menuItems, posts, stories} from "./data/mockData";
import type {Author, Post} from "./types";
import "./ThichBongDaPage.css";

const CURRENT_AUTHOR: Author = {id: "me", name: "Bạn"};

export default function ThichBongDaPage() {
    const [postList, setPostList] = useState<Post[]>(posts);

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