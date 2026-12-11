import {useState} from "react";
import type {Post} from "../types";
import "../../../styles/PostCard.css";

interface Props {
    post: Post;
}

const PREVIEW_PARAGRAPHS = 2;

export default function PostCard({post}: Props) {
    const [expanded, setExpanded] = useState(false);

    const hasMore = post.paragraphs.length > PREVIEW_PARAGRAPHS;
    const shown = expanded ? post.paragraphs : post.paragraphs.slice(0, PREVIEW_PARAGRAPHS);

    return (
        <article className="post-card">
            <header className="post-card__head">
                {post.author.avatar ? (
                    <img
                        className="post-card__avatar post-card__avatar--img"
                        src={post.author.avatar}
                        alt={post.author.name}
                    />
                ) : (
                    <span className="post-card__avatar" aria-hidden="true">
        {post.author.name.charAt(0).toUpperCase()}
    </span>
                )}
                <div>
                    <div className="post-card__author">{post.author.name}</div>
                    <div className="post-card__time">{post.timeAgo}</div>
                </div>
            </header>

            <h2 className="post-card__title">{post.title}</h2>
            {post.subtitle && <p className="post-card__subtitle">{post.subtitle}</p>}

            {shown.map((text, i) => {
                const isFaded = !expanded && hasMore && i === shown.length - 1;
                return (
                    <p key={i} className={`post-card__text ${isFaded ? "post-card__text--faded" : ""}`}>
                        {text}
                    </p>
                );
            })}

            {hasMore && (
                <button type="button" className="post-card__more" onClick={() => setExpanded((v) => !v)}>
                    {expanded ? "Thu gọn" : "Xem thêm"}
                </button>
            )}

            {post.images.length > 0 && (
                <div className={`post-card__images post-card__images--${Math.min(post.images.length, 2)}`}>
                    {post.images.slice(0, 2).map((src, i) => (
                        <img key={i} src={src} alt="" loading="lazy"/>
                    ))}
                </div>
            )}
        </article>
    );
}