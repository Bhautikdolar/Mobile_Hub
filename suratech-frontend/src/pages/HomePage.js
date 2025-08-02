import React from 'react';
import { Link } from 'react-router-dom';
import ListPage from './ListPage'; // We will display the list component here
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="homepage-container">
      <div className="hero-section">
        <h1>Welcome to Mobile Hub</h1>
        <p>The best place in Surat to buy and sell used mobile phones.</p>
        <Link to="/add" className="sell-now-btn">
          Sell Your Phone Now
        </Link>
      </div>
      
      {/* We are now displaying the list of all phones directly on the homepage */}
      <ListPage />

    </div>
  );
};

export default HomePage;
