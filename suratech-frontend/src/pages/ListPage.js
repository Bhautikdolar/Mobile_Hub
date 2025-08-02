import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MobileCard from '../components/MobileCard'; // Corrected relative path
import './ListPage.css';

const ListPage = () => {
  const [phones, setPhones] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPhones = async () => {
      try {
        // Fetch all available mobile listings from the backend API
        const res = await axios.get('http://localhost:8800/api/mobile');
        setPhones(res.data);
      } catch (err) {
        console.error("Failed to fetch phones:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPhones();
  }, []); // The empty dependency array means this effect runs once when the component mounts

  // Display a loading message while data is being fetched
  if (loading) return <p className="page-message">Loading listings...</p>;

  return (
    <div className="list-page">
      <h1>Available Mobiles</h1>
      <div className="phones-grid">
        {/* Check if there are any phone listings to display */}
        {phones.length > 0 ? (
          // If there are phones, map over the array and render a MobileCard for each one
          phones.map(phone => <MobileCard key={phone.mobile_id} phone={phone} />)
        ) : (
          // If there are no phones, display a message
          <p className="page-message">No listings found at the moment.</p>
        )}
      </div>
    </div>
  );
};

export default ListPage;
