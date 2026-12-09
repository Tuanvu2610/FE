import '../styles/Header.css';
import {Link, useNavigate, useLocation} from "react-router-dom";
import {SearchComponent, NavMenuComponent} from "./index.ts";
import {useState} from "react";
import LoginModal from "./LoginModal.tsx";

interface User {
    id: number;
    email: string;
    name: string;
}
const HeaderComponent = () => {
    const [showLogin, setShowLogin] = useState(false);
    const [user, setUser] = useState<User | null>(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });
    const isLoggedIn = !!user;

    const [showUserMenu, setShowUserMenu] = useState(false);
    const navigate = useNavigate();
    const handleLogin = () => {
        setShowLogin(true);
    };
    const {pathname} = useLocation();
    const isFootballPage = pathname === "/thich-bong-da";
    const handleCloseLogin = () => {
        setShowLogin(false);
    };
    const handleIsLogin = () => {
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    };
    const handleUserMenu = () => {
        setShowUserMenu(!showUserMenu);
    };
    const handleLogout = () => {
        localStorage.removeItem("user");
        setUser(null);
        setShowUserMenu(false);
        window.location.href = "/";
    };
    const notification = () => {
        if (!user) return 0;
        const savedNews = JSON.parse(
            localStorage.getItem(`user_${user.id}`) || "[]"
        );
        return savedNews.length;
    }
    const history = () => {
        if (!user) return 0;
        const history = JSON.parse(
            localStorage.getItem(`user_his_${user.id}`) || "[]"
        );
        return history.length;
    }
    const handleNavClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const target = e.target as HTMLElement;
        if (target.closest(".sub-menu")) return; // bỏ qua click trong menu con
        const item = target.closest(".item-menu");
        const label = item?.childNodes[0]?.textContent?.trim();
        if (label === "24H THÍCH BÓNG ĐÁ - THỂ THAO") {
            navigate("/thich-bong-da");
        }
    };
    return (
        <>
            <div className="cover-header">
                <div className="left-header">
                    <Link to="/" className="logo">
                        <img src="https://icdn.24h.com.vn/images/2023/logo-24h-new.svg" alt="24h"/>
                    </Link>
                    <Link to="/thich-bong-da" className="logo">
                        <img
                            src="https://icdn.24h.com.vn/upload/3-2025/images/2025-09-05/logo_mxh_new_2-1757045703-990-width93height40.png"
                            alt="24h thích bóng đá - thể thao"/>
                    </Link>
                </div>
                <div className="right-header">
                    <div className="logo">
                        <img
                            src="https://icdn.24h.com.vn/upload/1-2025/images/2025-02-12/giavang2-1739325917-165-width85height40.png"
                            alt=""/>
                    </div>
                    <div className="style-title">
                        <i className="fa-solid fa-chart-line"></i>
                        <p className="text-title">Đoán tỷ số</p>
                    </div>
                    <Link to="/lich" className="style-title" style={{textDecoration: "none", color: "inherit"}}>
                        <i className="fa-solid fa-calendar-days"></i>
                        <p className="text-title">Lịch</p>
                    </Link>
                    <SearchComponent/>
                    {isLoggedIn ? (
                        <div className="cover-login" onClick={handleUserMenu}>
                            <i className="fa-solid fa-user avt-login"></i>
                            <i className="fa-solid fa-sort-down"></i>
                            {showUserMenu && (
                                <div className="user-dropdown">
                                    <p className="user-name">{user?.name}</p>
                                    <ul className="info-list">
                                        <li className="info-item">
                                            <i className="fa-solid fa-user"></i>
                                            <Link className="link-menu" to={"/tai-khoan"}>Thông tin tài khoản</Link>
                                        </li>
                                        <li className="info-item">
                                            <i className="fa-solid fa-bookmark"></i>
                                            <Link className="link-menu" to={"/tai-khoan/tin-da-luu"}>Tin bài đã lưu</Link>
                                            <span className="notification">{notification()}</span>
                                        </li>
                                        <li className="info-item">
                                            <i className="fa-solid fa-list"></i>
                                            <Link className="link-menu" to={"/tai-khoan/tin-da-xem"}>Tin bài đã xem</Link>
                                            <span className="notification">{history()}</span>
                                        </li>
                                        <li className="info-item" onClick={handleLogout}>
                                            <i className="fa-solid fa-right-from-bracket"></i>
                                            <span>Thoát tài khoản</span>
                                        </li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="cover-login">
                            <i className="fa-solid fa-user"></i>
                            <button className="btn-login" onClick={handleLogin}> Đăng nhập</button>
                        </div>
                    )}
                    {showLogin && (
                        <LoginModal onClose={handleCloseLogin} onLogin={handleIsLogin}/>
                    )}
                </div>
            </div>
            {!isFootballPage && (
                <div onClick={handleNavClick}>
                    <NavMenuComponent/>
                </div>
            )}
        </>
    );
}
export default HeaderComponent;