import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import './MyOrdersPage.css'; // New stylesheet for this page

const MyOrdersPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);
    const serverUrl = 'http://localhost:8800';

    useEffect(() => {
        if (user) {
            const fetchOrders = async () => {
                try {
                    const res = await axios.get('http://localhost:8800/api/orders/my-orders');
                    setOrders(res.data);
                } catch (err) {
                    console.error("Failed to fetch orders:", err);
                } finally {
                    setLoading(false);
                }
            };
            fetchOrders();
        }
    }, [user]);

    if (loading) return <p className="page-message">Loading your orders...</p>;

    return (
        <div className="my-orders-page">
            <h1>My Orders</h1>
            {orders.length > 0 ? (
                <div className="orders-list">
                    {orders.map(order => (
                        <div key={order.order_id} className="order-card">
                            <img 
                                src={order.image_url ? `${serverUrl}${order.image_url}` : 'https://via.placeholder.com/100?text=No+Image'} 
                                alt={`${order.brand} ${order.model}`} 
                                className="order-image"
                            />
                            <div className="order-details">
                                <h2>{order.brand} {order.model}</h2>
                                <p>Sold by: {order.seller_username}</p>
                                <p>Purchase Date: {new Date(order.order_date).toLocaleDateString()}</p>
                            </div>
                            <div className="order-price">
                                <p>₹{order.total_price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="page-message">You have not purchased any phones yet.</p>
            )}
        </div>
    );
};

export default MyOrdersPage;
