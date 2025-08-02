import React from 'react';
import { Link } from 'react-router-dom';
import './MobileCard.css';

const MobileCard = ({ phone }) => {
  const serverUrl = 'http://localhost:8800';
  return (
    <div className="mobile-card">
      <Link to={`/phone/${phone.mobile_id}`}>
        <img 
          src={phone.image_url ? `${serverUrl}${phone.image_url}` : 'https://via.placeholder.com/300?text=No+Image'} 
          alt={`${phone.brand} ${phone.model}`} 
          className="mobile-image" 
        />
        <div className="mobile-info">
          <h3 className="mobile-name">{phone.brand} {phone.model}</h3>
          <p className="mobile-price">₹{phone.price}</p>
          <span className="seller-info">Seller: {phone.seller_username}</span>
        </div>
      </Link>
    </div>
  );
};

export default MobileCard;