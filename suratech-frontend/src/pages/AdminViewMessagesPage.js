// src/pages/AdminViewMessagesPage.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminPage.css';

const AdminViewMessagesPage = () => {
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const res = await axios.get('http://localhost:8800/api/admin/messages');
                setMessages(res.data);
            } catch (err) {
                console.error("Failed to fetch messages:", err);
            }
        };
        fetchMessages();
    }, []);

    return (
        <div className="admin-page-container">
            <h1>Contact Form Messages</h1>
            <div className="messages-list">
                {messages.length > 0 ? messages.map(msg => (
                    <div key={msg.message_id} className="message-card">
                        <div className="message-header">
                            <strong>From: {msg.name}</strong> ({msg.email})
                            <em>{new Date(msg.submitted_at).toLocaleString()}</em>
                        </div>
                        <p className="message-body">{msg.message}</p>
                    </div>
                )) : <p>No messages found.</p>}
            </div>
        </div>
    );
};
export default AdminViewMessagesPage;