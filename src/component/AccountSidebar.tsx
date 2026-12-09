import { NavLink } from "react-router-dom";
import "../styles/AccountSidebar.css";

interface User {
    name?: string;
    email?: string;
}

const AccountSidebar = () => {
    const user: User = JSON.parse(
        localStorage.getItem("user") || "{}"
    );
    const handleLogout = () => {
        localStorage.removeItem("user");
        window.location.href = "/";
    };
    return (
        <aside className="account-sidebar">
            <div className="account-user">
                <div className="account-avatar">
                    <i className="fa-solid fa-user"></i>
                </div>
                <div className="account-user-info">
                    <strong>{user.name || "Người dùng"}</strong>
                    <small>{user.email}</small>
                </div>
            </div>

            <ul className="account-menu">
                <li>
                    <NavLink to="/tai-khoan">
                        <i className="fa-solid fa-user"></i>
                        <span>Thông tin tài khoản</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/tai-khoan/tin-da-luu">
                        <i className="fa-solid fa-bookmark"></i>
                        <span>Tin bài đã lưu</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/tai-khoan/tin-da-xem">
                        <i className="fa-solid fa-list"></i>
                        <span>Tin bài đã xem</span>
                    </NavLink>
                </li>
                <li>
                    <button className="account-logout" onClick={handleLogout}>
                        <i className="fa-solid fa-right-from-bracket"></i>
                        <span>Thoát tài khoản</span>
                    </button>
                </li>
            </ul>
        </aside>
    );
};

export default AccountSidebar;
