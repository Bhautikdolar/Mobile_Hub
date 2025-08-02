import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './AuthPage.css'; // We can reuse the same styles

const AdminLoginPage = () => {
    const [inputs, setInputs] = useState({ email: "", password: "" });
    const [err, setErr] = useState(null);
    const navigate = useNavigate();
    const { login, logout } // Added logout to handle non-admin logins
     = useContext(AuthContext);

    const handleChange = e => {
        setInputs(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async e => {
        e.preventDefault();
        setErr(null);
        try {
            const { user } = await login(inputs);
            // Check if the logged-in user has the 'admin' role
            if (user && user.role === 'admin') {
                navigate("/admin/manage-listings"); // Redirect to admin panel
            } else {
                setErr("Access Denied: You are not an administrator.");
                // Log out the non-admin user immediately
                logout(); 
            }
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
                <h1>Administrator Login</h1>
                <form onSubmit={handleSubmit}>
                    <input required type="email" placeholder="Email" name="email" onChange={handleChange} />
                    <input required type="password" placeholder="Password" name="password" onChange={handleChange} />
                    <button type="submit">Login as Admin</button>
                    {err && <p className="error-message">{err}</p>}
                </form>
            </div>
        </div>
    );
};

export default AdminLoginPage;
