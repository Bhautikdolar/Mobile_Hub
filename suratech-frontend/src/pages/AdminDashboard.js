// src/pages/AdminDashboard.js
import React from 'react';
import './AdminPage.css'; // Reusing styles

const AdminDashboard = () => {
  // In a real app, you would fetch stats from the backend here
  // For example: number of users, number of listings, etc.
  return (
    <div className="admin-page-container">
        <h1>Admin Dashboard</h1>
        <p>Welcome to the admin panel. Use the sidebar to manage the site.</p>
        <div className="dashboard-stats">
            <div className="stat-card">
                <h2>15</h2>
                <p>Total Listings</p>
            </div>
            <div className="stat-card">
                <h2>8</h2>
                <p>Total Users</p>
            </div>
            <div className="stat-card">
                <h2>3</h2>
                <p>New Messages</p>
            </div>
        </div>
    </div>
  );
};

export default AdminDashboard