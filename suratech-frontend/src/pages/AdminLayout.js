import React from 'react';
import { NavLink, Outlet } from 'react-router-dom'; // Import Outlet here
import './AdminLayout.css';

const AdminLayout = () => {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2>Admin Panel</h2>
        <nav>
          <NavLink to="/admin/dashboard">Dashboard</NavLink>
          <NavLink to="/admin/manage-listings">Manage Phones</NavLink>
          <NavLink to="/admin/manage-users">Manage Users</NavLink>
          <NavLink to="/admin/orders">Manage Orders</NavLink>
          <NavLink to="/admin/messages">View Messages</NavLink>
          <a href="/" target="_blank" rel="noopener noreferrer">View Live Site</a>
        </nav>
      </aside>
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
