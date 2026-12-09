import '../styles/LoginModal.css';
import { useState } from 'react';
import {loginAPI} from "../services/authService.ts";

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
    const handleLogin = async (email: string, password: string) => {
        try {
            await loginAPI(email, password);
            onLogin();
            onClose();
        } catch (err) {
            alert("Email hoặc mật khẩu không chính xác!");
        }
    };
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
