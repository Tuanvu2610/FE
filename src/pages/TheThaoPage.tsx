import CategoryPage from "./CategoryPage";

function TheThaoPage() {
    return (
        <CategoryPage
            title="THỂ THAO"
            source="thethao"
            sideTitle="GÓC THỂ THAO"
            updateTitle="TIN THỂ THAO MỚI CẬP NHẬT"
            navItems={[
                {icon: "fa-futbol", label: "BÓNG ĐÁ"},
                {icon: "fa-trophy", label: "BẢNG XẾP HẠNG"},
                {icon: "fa-medal", label: "KẾT QUẢ"},
                {icon: "fa-video", label: "VIDEO"},
            ]}
        />
    );
}

export default TheThaoPage;