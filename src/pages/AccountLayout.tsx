import { Outlet } from "react-router-dom";
import AccountSidebar from "../component/AccountSidebar.tsx";

const AccountLayout = () => {
    return (
        <div className="account-layout">
            <AccountSidebar />
            <main className="account-main">
                <Outlet />
            </main>
        </div>
    );
};

export default AccountLayout;
