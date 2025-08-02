import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import MobileCard from '../components/MobileCard';
import './ListPage.css';

const MyListingsPage = () => {
  const [myPhones, setMyPhones] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      const fetchMyPhones = async () => {
        try {
          const res = await axios.get('http://localhost:8800/api/mobile/my-listings');
          setMyPhones(res.data);
        } catch (err) {
          console.error("Failed to fetch listings:", err);
        } finally {
          setLoading(false);
        }
      };
      fetchMyPhones();
    }
  }, [user]);

  if (loading) return <p className="page-message">Loading your listings...</p>;

  return (
    <div className="list-page">
      <h1>My Listings</h1>
      {/* Wrapped the button in a container for centering */}
      <div className="add-new-container">
        <Link to="/add" className="add-new-btn">Add New Phone</Link>
      </div>
      <div className="phones-grid">
        {myPhones.length > 0 ? (
          myPhones.map(phone => <MobileCard key={phone.mobile_id} phone={phone} />)
        ) : (
          <p className="page-message">You haven't listed any phones yet.</p>
        )}
      </div>
    </div>
  );
};

export default MyListingsPage;