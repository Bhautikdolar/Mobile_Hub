import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import './DetailPage.css';

const DetailPage = () => {
  const [phone, setPhone] = useState(null);
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const serverUrl = 'http://localhost:8800';

  useEffect(() => {
    const fetchPhone = async () => {
      try {
        const res = await axios.get(`http://localhost:8800/api/mobile/${id}`);
        setPhone(res.data);
      } catch (err) {
        console.error("Failed to fetch phone details:", err);
      }
    };
    fetchPhone();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this listing?")) {
      try {
        await axios.delete(`http://localhost:8800/api/mobile/${id}`);
        navigate("/my-listings");
      } catch (err) {
        console.error(err);
        alert("Failed to delete listing.");
      }
    }
  };

  const handleBuyNow = async () => {
    if (!user) {
        alert("Please log in to purchase an item.");
        navigate("/login");
        return;
    }
    if (window.confirm("Are you sure you want to buy this phone?")) {
        try {
            await axios.post('http://localhost:8800/api/orders', {
                mobile_id: phone.mobile_id,
                total_price: phone.price
            });
            alert("Purchase successful! You can view this in 'My Orders'.");
            navigate("/my-orders");
        } catch (err) {
            console.error(err);
            alert("Failed to complete purchase.");
        }
    }
  };

  if (!phone) return <p className="page-message">Loading...</p>;

  // Check if the logged-in user is the owner of the listing
  const isOwner = user && user.id === phone.user_id;

  return (
    <div className="detail-page">
      <div className="detail-image-container">
        <img 
          src={phone.image_url ? `${serverUrl}${phone.image_url}` : 'https://via.placeholder.com/400?text=No+Image'} 
          alt={`${phone.brand} ${phone.model}`} 
          className="detail-image" 
        />
      </div>
      <div className="detail-info">
        <h1>{phone.brand} {phone.model}</h1>
        <p className="storage">{phone.storage_gb} GB Storage</p>
        <p className="price">₹{phone.price}</p>
        <p className="description">{phone.description}</p>
        <p className="seller">Sold by: <strong>{phone.seller_username}</strong></p>
        
        {isOwner ? (
          // If the user is the owner, show Edit and Delete buttons
          <div className="owner-actions">
            <Link to={`/edit/${phone.mobile_id}`} className="action-btn edit-btn">Edit</Link>
            <button onClick={handleDelete} className="action-btn delete-btn">Delete</button>
          </div>
        ) : (
          // If the user is not the owner, show the Buy Now button
          <button onClick={handleBuyNow} className="action-btn buy-now-btn">Buy Now</button>
        )}
      </div>
    </div>
  );
};

export default DetailPage;
