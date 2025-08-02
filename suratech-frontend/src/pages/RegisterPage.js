import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AuthPage.css';

const RegisterPage = () => {
    const [inputs, setInputs] = useState({ username: "", email: "", password: "" });
    const [err, setErr] = useState(null);
    const navigate = useNavigate();

    const handleChange = e => {
        setInputs(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async e => {
        e.preventDefault();
        setErr(null);
        try {
            await axios.post("http://localhost:8800/api/register", inputs);
            alert("Registration successful! Please log in.");
            navigate("/login");
        } catch (err) {
            if (err.response) {
                setErr(err.response.data.message);
            } else {
                setErr("Network Error or server is down.");
            }
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <h1>Create an Account</h1>
                <form onSubmit={handleSubmit}>
                    <input required type="text" placeholder="Username" name="username" onChange={handleChange} />
                    <input required type="email" placeholder="Email" name="email" onChange={handleChange} />
                    <input required type="password" placeholder="Password" name="password" onChange={handleChange} />
                    <button type="submit">Register</button>
                    {err && <p className="error-message">{err}</p>}
                    <span>Do you have an account? <Link to="/login">Login</Link></span>
                </form>
            </div>
        </div>
    );
};

export default RegisterPage;