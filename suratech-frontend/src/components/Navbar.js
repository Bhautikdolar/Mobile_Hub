import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          Mobile Hub
        </Link>
        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/add" className="nav-link">Sell Your Phone</Link>
          <Link to="/contact" className="nav-link">Contact Us</Link>
          
          {user ? (
            // If a user is logged in, show these links
            <>
              <Link to="/my-listings" className="nav-link">My Listings</Link>
              <Link to="/my-orders" className="nav-link">My Orders</Link>
              
              {/* Only show the Admin Panel link if the user's role is 'admin' */}
              {user.role === 'admin' && (
                <Link to="/admin/dashboard" className="nav-link">Admin Panel</Link>
              )}

              <span className="nav-link welcome-user">Hi, {user.username}</span>
              <button onClick={handleLogout} className="nav-link nav-link-button logout-btn">Logout</button>
            </>
          ) : (
            // If no user is logged in, show these links
            <>
              <Link to="/register" className="nav-link">Register</Link>
              <Link to="/login" className="nav-link nav-link-button">Login</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
