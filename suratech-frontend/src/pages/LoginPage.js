import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './AuthPage.css';

const LoginPage = () => {
    const [inputs, setInputs] = useState({ email: "", password: "" });
    const [err, setErr] = useState(null);
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const handleChange = e => {
        setInputs(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async e => {
        e.preventDefault();
        setErr(null);
        try {
            await login(inputs);
            navigate("/my-listings");
        } catch (err) {
            if (err.response) {
                setErr(err.response.data.message);
            } else {
                setErr("Network Error: Could not connect to server.");
            }
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <h1>Login to Your Account</h1>
                <form onSubmit={handleSubmit}>
                    <input required type="email" placeholder="Email" name="email" onChange={handleChange} />
                    <input required type="password" placeholder="Password" name="password" onChange={handleChange} />
                    <button type="submit">Login</button>
                    {err && <p className="error-message">{err}</p>}
                    <span>Don't have an account? <Link to="/register">Register</Link></span>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;