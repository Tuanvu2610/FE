import {useState} from "react";
import type {Author} from "../types";
import "../../../styles/PostComposer.css";

interface Props {
    author: Author;
    onSubmit: (title: string, content: string) => void;
}

export default function PostComposer({author, onSubmit}: Props) {
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const canSubmit = title.trim() !== "" && content.trim() !== "";

    const close = () => {
        setOpen(false);
        setTitle("");
        setContent("");
    };

    const handleSubmit = () => {
        if (!canSubmit) return;
        onSubmit(title.trim(), content.trim());
        close();
    };

    const avatar = (
        <span className="post-composer__avatar" aria-hidden="true">
      {author.name.charAt(0).toUpperCase()}
    </span>
    );

    if (!open) {
        return (
            <button type="button" className="post-composer__pill" onClick={() => setOpen(true)}>
                {avatar}
                <span className="post-composer__placeholder">Hôm nay bạn muốn chia sẻ điều gì?</span>
            </button>
        );
    }

    return (
        <div className="post-composer__box">
            <div className="post-composer__head">
                {avatar}
                <strong>{author.name}</strong>
            </div>

            <input
                className="post-composer__title"
                type="text"
                placeholder="Tiêu đề bài viết"
                maxLength={150}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                autoFocus
            />
            <textarea
                className="post-composer__content"
                placeholder="Nội dung chia sẻ (xuống dòng để tách đoạn)"
                rows={5}
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />

            <div className="post-composer__actions">
                <button type="button" className="post-composer__btn post-composer__btn--ghost" onClick={close}>
                    Hủy
                </button>
                <button
                    type="button"
                    className="post-composer__btn post-composer__btn--primary"
                    disabled={!canSubmit}
                    onClick={handleSubmit}
                >
                    Đăng bài
                </button>
            </div>
        </div>
    );
}