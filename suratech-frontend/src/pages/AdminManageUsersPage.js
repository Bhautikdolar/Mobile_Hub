// src/pages/AdminManageUsersPage.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminPage.css';

const AdminManageUsersPage = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await axios.get('http://localhost:8800/api/admin/users');
                setUsers(res.data);
            } catch (err) {
                console.error("Failed to fetch users:", err);
            }
        };
        fetchUsers();
    }, []);

    const handleDelete = async (userId) => {
        if (window.confirm("Are you sure you want to delete this user? This is irreversible.")) {
            try {
                await axios.delete(`http://localhost:8800/api/admin/users/${userId}`);
                setUsers(users.filter(user => user.user_id !== userId));
            } catch (err) {
                alert(err.response?.data?.message || "Failed to delete user.");
            }
        }
    };

    return (
        <div className="admin-page-container">
            <h1>Manage Users</h1>
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.user_id}>
                            <td>{user.user_id}</td>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                            <td>{user.role}</td>
                            <td className="actions-cell">
                                <button onClick={() => handleDelete(user.user_id)} className="action-btn delete-btn">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default AdminManageUsersPage;