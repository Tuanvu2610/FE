import {useState} from "react";
import type {LeagueItem} from "../types";
import "../../../styles/LeagueNavBar.css";

interface Props {
    leagues: LeagueItem[];
}

export default function LeagueNavBar({leagues}: Props) {
    const [open, setOpen] = useState(false);

    return (
        <nav className="league-nav" aria-label="Giải đấu">
            <div className="league-nav__inner">
                <button
                    type="button"
                    className="league-nav__burger"
                    aria-label="Mở menu"
                    aria-expanded={open}
                    onClick={() => setOpen((v) => !v)}
                >
                    <span/>
                    <span/>
                    <span/>
                </button>

                <ul className={`league-nav__list ${open ? "league-nav__list--open" : ""}`}>
                    {leagues.map((l) => (
                        <li key={l.id}>
                            <a href={l.to} className="league-nav__link">
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
