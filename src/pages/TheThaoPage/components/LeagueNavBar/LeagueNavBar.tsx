import {useState} from "react";
import type {LeagueItem} from "../../types";
import styles from "./LeagueNavBar.module.css";

interface Props {
    leagues: LeagueItem[];
}

export default function LeagueNavBar({leagues}: Props) {
    const [open, setOpen] = useState(false);

    return (
        <nav className={styles.nav} aria-label="Giải đấu">
            <div className={styles.inner}>
                <button
                    type="button"
                    className={styles.burger}
                    aria-label="Mở menu"
                    aria-expanded={open}
                    onClick={() => setOpen((v) => !v)}
                >
                    <span/>
                    <span/>
                    <span/>
                </button>

                <ul className={`${styles.list} ${open ? styles.open : ""}`}>
                    {leagues.map((l) => (
                        <li key={l.id}>
                            <a href={l.to} className={styles.link}>
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}