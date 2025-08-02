import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminPage.css';

const AdminManageOrdersPage = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                // Fetches all orders from the admin-specific endpoint
                const res = await axios.get('http://localhost:8800/api/admin/orders');
                setOrders(res.data);
            } catch (err) {
                console.error("Failed to fetch orders:", err);
            }
        };
        fetchOrders();
    }, []);

    return (
        <div className="admin-page-container">
            <h1>Manage Orders</h1>
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Date</th>
                        <th>Buyer</th>
                        <th>Phone</th>
                        <th>Total Price</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(order => (
                        <tr key={order.order_id}>
                            <td>{order.order_id}</td>
                            <td>{new Date(order.order_date).toLocaleDateString()}</td>
                            <td>{order.buyer_username}</td>
                            <td>{order.brand} {order.model}</td>
                            <td>₹{order.total_price}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default AdminManageOrdersPage;
