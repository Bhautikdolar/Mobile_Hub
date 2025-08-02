// src/pages/ContactUsPage.js
import React, { useState } from 'react';
import axios from 'axios';
import './AddPage.css'; // Reuse styles from AddPage for the form

const ContactUsPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    
    const handleChange = e => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:8800/api/contact', formData);
            alert(res.data.message);
            setFormData({ name: '', email: '', message: '' }); // Clear form after submission
        } catch (err) {
            alert("Failed to send message. Please try again later.");
        }
    };

    return (
        <div className="add-page">
            <h1>Contact Us</h1>
            <p style={{textAlign: 'center', marginBottom: '30px'}}>Have a question? Fill out the form below and we'll get back to you.</p>
            <form className="add-form" onSubmit={handleSubmit}>
                <input type="text" placeholder="Your Name" name="name" value={formData.name} onChange={handleChange} required />
                <input type="email" placeholder="Your Email" name="email" value={formData.email} onChange={handleChange} required />
                <textarea placeholder="Your Message" name="message" value={formData.message} onChange={handleChange} required />
                <button type="submit">Send Message</button>
            </form>
        </div>
    );
};
export default ContactUsPage;
