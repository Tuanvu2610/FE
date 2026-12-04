import {useState} from "react";
import type {MenuItem} from "../types";
import "../../../styles/Sidebar.css";

interface Props {
    menuItems: MenuItem[];
    hotTags: string[];
}

export default function Sidebar({menuItems, hotTags}: Props) {
    const [activeId, setActiveId] = useState(menuItems[0]?.id);

    return (
        <div className="tt-sidebar">
            <ul className="tt-sidebar__menu">
                {menuItems.map((item) => (
                    <li key={item.id}>
                        <a
                            href={item.to}
                            className={`tt-sidebar__item ${item.id === activeId ? "tt-sidebar__item--active" : ""}`}
                            onClick={() => setActiveId(item.id)}
                        >
              <span className="tt-sidebar__icon" aria-hidden="true">
                {item.icon}
              </span>
                            {item.label}
                        </a>
                    </li>
                ))}
            </ul>

            <hr className="tt-sidebar__divider"/>

            <h3 className="tt-sidebar__heading">TÂM ĐIỂM 24H</h3>
            <ul className="tt-sidebar__tags">
                {hotTags.map((tag) => (
                    <li key={tag}>
                        <a href="#" className="tt-sidebar__tag">
                            {tag}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}