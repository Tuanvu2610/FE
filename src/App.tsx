import './App.css'
import Home from "./component/Home";
import BackToTop from "./component/BackToTop";
import {FooterComponet, HeaderComponent} from "./component";
import {Routes, Route} from "react-router-dom";
import AsianCupPage from "./pages/AsianCupPage";
import CrimePage from "./pages/CrimePage";
import FashionPage from "./pages/FashionPage";
import HiTechPage from "./pages/HiTechPage";
import FinancePage from "./pages/FinancePage";
import TodayPage from "./pages/TodayPage.tsx";
import AmThucPage from "./pages/AmThucPage";
import FootballPage from "./pages/FootballPage.tsx";
import BeautyPage from "./pages/BeautyPage.tsx";
import GiaoDucPage from "./pages/GiaoDucPage";
import BanTreCuocSongPage from "./pages/BanTreCuocSongPage.tsx";
import FilmPage from "./pages/FilmPage.tsx";
import CaNhacMTVPage from "./pages/CaNhacMTVPage.tsx";
import CalendarPage from "./pages/CalendarPage";
import DistrictSearchPage from "./pages/DistrictSearchPage.tsx";
import WeatherPage from "./pages/WeatherPage.tsx";
import DuLichPage from "./pages/DuLichPage.tsx";
import OtoPage from "./pages/OtoPage";
import ThiTruongTieuDungPage from "./pages/ThiTruongTieuDungPage";
import PhiThuongKyQuacPage from "./pages/PhiThuongKyQuacPage";
import HealtyPage from "./pages/HealtyPage.tsx";
import SearchPage from "./pages/SearchPage.tsx";
import CongNgheThongTinPage from "./pages/CongNgheThongTinPage";
import ArticleDetailPage from "./pages/ArticleDetailPage";
import AccountInfoPage from "./pages/AccountInfoPage.tsx";
import AccountLayout from "./pages/AccountLayout.tsx";
import TheThaoPage from "./pages/TheThaoPage.tsx";
import SavedNewsPage from "./pages/SavedNewsPage.tsx";
import HistoryPage from "./pages/HistoryPage.tsx";
import ThichBongDaPage from "./pages/ThichBongDaPage/ThichBongDaPage.tsx";

function App() {
    return (
        <>
            <HeaderComponent/>

            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/bong-da" element={<FootballPage/>}/>
                <Route path="/asian-cup" element={<AsianCupPage/>}/>
                <Route path="/an-ninh-hinh-su" element={<CrimePage/>}/>
                <Route path="/thoi-trang" element={<FashionPage/>}/>
                <Route path="/thoi-trang-hi-tech" element={<HiTechPage/>}/>
                <Route path="/tai-chinh-bat-dong-san" element={<FinancePage/>}/>
                <Route path="/trong-ngay" element={<TodayPage/>}/>
                <Route path="/am-thuc" element={<AmThucPage/>}/>
                <Route path="/lam-dep" element={<BeautyPage/>}/>
                <Route path="/giao-duc-du-hoc" element={<GiaoDucPage/>}/>
                <Route path="/ban-tre-cuoc-song" element={<BanTreCuocSongPage/>}/>
                <Route path="/phim" element={<FilmPage/>}/>
                <Route path="/ca-nhac-mtv" element={<CaNhacMTVPage/>}/>
                <Route path="/lich" element={<CalendarPage/>}/>
                <Route path="/tra-cuu-phuong-xa" element={<DistrictSearchPage/>}/>
                <Route path="/du-bao-thoi-tiet" element={<WeatherPage/>}/>
                <Route path="/du-lich" element={<DuLichPage/>}/>
                <Route path="/oto" element={<OtoPage/>}/>
                <Route path="/thi-truong-tieu-dung" element={<ThiTruongTieuDungPage/>}/>
                <Route path="/phi-thuong-ky-quac" element={<PhiThuongKyQuacPage/>}/>
                <Route path="/suc-khoe-doi-song" element={<HealtyPage/>}/>
                <Route path="/tim-kiem" element={<SearchPage/>}/>
                <Route path="/cong-nghe-thong-tin" element={<CongNgheThongTinPage/>}/>
                <Route path="/the-thao" element={<TheThaoPage/>}/>
                <Route path="/thich-bong-da" element={<ThichBongDaPage/>}/>
                <Route path="/chi-tiet-bai-bao" element={<ArticleDetailPage/>}/>
                <Route path="/tai-khoan" element={<AccountLayout/>}>
                    <Route index element={<AccountInfoPage/>}/>
                    <Route path="tin-da-luu" element={<SavedNewsPage/>}/>
                    <Route path="tin-da-xem" element={<HistoryPage/>}/>
                </Route>
            </Routes>

            <BackToTop/>
            <FooterComponet/>
        </>
    );
}

export default App;
