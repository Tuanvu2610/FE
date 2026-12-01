import '../styles/LoginModal.css';
import { useState } from 'react';


const LoginModal = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const handleEmail = (e: any) => {
        setEmail(e.target.value);
    }
    const handlePass = (e: any) => {
        setPassword(e.target.value);
    }
    return (
        <div className="login-overlay">
            <div className="login-modal">
                <button className="close-login">
                    &times;
                </button>
                <h2>Đăng nhập</h2>
                <p>Chào mừng bạn quay trở lại 24h</p>

                <div>
                    <input type="email" placeholder="Email" value={email}
                        onChange={handleEmail} />
                    <input type="password" placeholder="Mật khẩu" value={password}
                        onChange={handlePass}/>
                    <button type="submit" className="btn-submit-login">
                        Đăng nhập
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginModal;
