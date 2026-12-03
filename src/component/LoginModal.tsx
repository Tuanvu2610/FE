import '../styles/LoginModal.css';
import { useState } from 'react';

interface Props {
    onClose: () => void;
    onLogin: () => void;
}

const LoginModal = ({ onClose, onLogin}: Props) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const handleEmail = (e: any) => {
        setEmail(e.target.value);
    }
    const handlePass = (e: any) => {
        setPassword(e.target.value);
    }
    const handleLogin = (email: string, pass: string) => {
        // if (pass === "user123" && email === "user1@gmail.com") {
        if (pass === "1" && email === "1") {
            onLogin();
            onClose();
        }else {
            alert("Email hoặc mật khẩu không chính xác!");
        }
    }
    return (
        <div className="login-overlay">
            <div className="login-modal">
                <button className="close-login" onClick={onClose}>
                    &times;
                </button>
                <h2>Đăng nhập</h2>
                <p>Chào mừng bạn quay trở lại 24h</p>

                <div>
                    <input type="email" placeholder="Email" value={email}
                        onChange={handleEmail} />
                    <input type="password" placeholder="Mật khẩu" value={password}
                        onChange={handlePass}/>
                    <button type="submit" className="btn-submit-login" onClick={() => handleLogin(email, password)}>
                        Đăng nhập
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginModal;
