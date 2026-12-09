import "../styles/AccountInfo.css";

interface UserInfo {
    id?: number;
    name?: string;
    email?: string;
}

const user: UserInfo = JSON.parse(
    localStorage.getItem("user") || "{}"
);

const AccountInfoPage = () => {
    return (
        <div className="account-info">
            <h2 className="account-info-title">
                Thông tin tài khoản
            </h2>
            <div className="avatar-section">
                <label>Ảnh đại diện</label>
                <div className="avatar-content">
                    <div className="avatar-preview">
                        <i className="fa-solid fa-user"></i>
                    </div>
                    <div className="avatar-upload">
                        <button type="button">Đổi ảnh</button>
                        <p>Định dạng PNG, JPG | Dung lượng tối đa 5MB</p>
                    </div>
                </div>
            </div>
            <div className="form-group">
                <label>Họ và tên</label>
                <input type="text" value={user.name || ""}/>
            </div>

            <div className="form-group">
                <label>Email</label>
                <input type="email" value={user.email || ""}/>
            </div>
            <div className="form-row">
                <div className="form-group">
                    <label>Số điện thoại</label>
                    <input type="text" placeholder="Nhập tại đây..."/>
                </div>

                <div className="form-group">
                    <label>Ngày sinh</label>
                    <input type="date" />
                </div>
            </div>

            <div className="form-group">
                <label>Địa chỉ</label>
                <textarea rows={3}></textarea>
            </div>

            <div className="form-group">
                <label>Giới tính</label>
                <div className="gender-group">
                    <label>
                        <input type="radio" name="gender" /> Nam
                    </label>
                    <label>
                        <input type="radio" name="gender" />Nữ
                    </label>
                </div>
            </div>
            <div className="form-group">
                <button className="btn-save-info">Cập nhật thông tin</button>
            </div>
        </div>
    );
};

export default AccountInfoPage;
