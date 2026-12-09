import LeagueNavBar from "./components/LeagueNavBar";
import Sidebar from "./components/Sidebar";
import StoryCarousel from "./components/StoryCarousel";
import { hotTags, leagues, menuItems, stories } from "./data/mockData";
import "./ThichBongDaPage.css";

export default function ThichBongDaPage() {
    return (
        <div className="tt-page">
            <LeagueNavBar leagues={leagues}/>

            <div className="tt-layout">
                <aside className="tt-left">
                    <Sidebar menuItems={menuItems} hotTags={hotTags}/>
                </aside>

                <main className="tt-center">
                    <StoryCarousel stories={stories}/>
                    <div className="tt-placeholder">Ô đăng bài + danh sách bài đăng</div>
                </main>

                <aside className="tt-right">
                    <div className="tt-placeholder">Chia sẻ nổi bật</div>
                </aside>
            </div>
        </div>
    );
}