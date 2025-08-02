import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminPage.css'; // We'll create this shared CSS file

const AdminManageListingsPage = () => {
  const [phones, setPhones] = useState([]);

  useEffect(() => {
    fetchPhones();
  }, []);

  // This endpoint needs to be created in your backend.
  // It should fetch ALL phones, including sold ones.
  const fetchPhones = async () => {
    try {
      // In a real app, you'd have a dedicated admin endpoint
      const res = await axios.get('http://localhost:8800/api/mobile'); 
      setPhones(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (phoneId) => {
    if (window.confirm('Are you sure you want to permanently delete this listing?')) {
      try {
        // This uses an admin-specific delete endpoint that bypasses ownership checks
        await axios.delete(`http://localhost:8800/api/admin/mobile/${phoneId}`); // Note: We need to create this endpoint
        fetchPhones(); // Refresh the list
      } catch (err) {
        console.error(err);
        alert('Failed to delete listing.');
      }
    }
  };

  return (
    <div className="admin-page-container">
      <h1>Manage All Listings</h1>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Model</th>
            <th>Seller</th>
            <th>Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {phones.map(phone => (
            <tr key={phone.mobile_id}>
              <td>{phone.brand} {phone.model}</td>
              <td>{phone.seller_username}</td>
              <td>₹{phone.price}</td>
              <td>{phone.is_sold ? 'Sold' : 'Available'}</td>
              <td className="actions-cell">
                <button onClick={() => handleDelete(phone.mobile_id)} className="action-btn delete-btn">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminManageListingsPage;
