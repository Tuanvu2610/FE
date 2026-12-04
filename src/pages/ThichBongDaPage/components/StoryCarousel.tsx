import {useCallback, useEffect, useRef, useState} from "react";
import type {Story} from "../types";
import "../../../styles/StoryCarousel.css";

interface Props {
    stories: Story[];
}

export default function StoryCarousel({stories}: Props) {
    const trackRef = useRef<HTMLDivElement>(null);
    const [canPrev, setCanPrev] = useState(false);
    const [canNext, setCanNext] = useState(true);

    const updateArrows = useCallback(() => {
        const el = trackRef.current;
        if (!el) return;
        setCanPrev(el.scrollLeft > 0);
        setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    }, []);

    useEffect(() => {
        updateArrows();
        window.addEventListener("resize", updateArrows);
        return () => window.removeEventListener("resize", updateArrows);
    }, [updateArrows, stories.length]);

    const scroll = (direction: 1 | -1) => {
        const el = trackRef.current;
        if (!el) return;
        el.scrollBy({left: direction * el.clientWidth * 0.8, behavior: "smooth"});
    };

    return (
        <section className="story-carousel" aria-label="Tin nổi bật">
            <div className="story-carousel__track" ref={trackRef} onScroll={updateArrows}>
                {stories.map((s) => (
                    <a key={s.id} href="#" className="story-carousel__card">
                        <img src={s.image} alt="" className="story-carousel__image" loading="lazy"/>
                        {s.badge && <span className="story-carousel__badge">{s.badge}</span>}
                        <h3 className="story-carousel__title">{s.title}</h3>
                    </a>
                ))}
            </div>

            {canPrev && (
                <button
                    type="button"
                    className="story-carousel__arrow story-carousel__arrow--prev"
                    aria-label="Xem tin trước"
                    onClick={() => scroll(-1)}
                >
                    ‹
                </button>
            )}
            {canNext && (
                <button
                    type="button"
                    className="story-carousel__arrow story-carousel__arrow--next"
                    aria-label="Xem tin tiếp theo"
                    onClick={() => scroll(1)}
                >
                    ›
                </button>
            )}
        </section>
    );
}