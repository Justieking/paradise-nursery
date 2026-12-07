import React, { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => setShowProductList(true);
  const handleHomeClick = () => setShowProductList(false);

  return (
    <div className="app-container">
      {/* Целевая (главная) страница */}
      <div className={`landing-page ${showProductList ? 'fade-out' : ''}`}>
        <div className="background-image"></div>
        <div className="landing-content">
          <div className="landing-left">
            <h1>Welcome To Paradise Nursery</h1>
            <div className="divider"></div>
            <p>Where Green Meets Serenity</p>
            <button className="get-started-button" onClick={handleGetStartedClick}>
              Get Started
            </button>
          </div>
          <div className="landing-right">
            <AboutUs />
          </div>
        </div>
      </div>

      {/* Страница со списком растений */}
      {showProductList && (
        <div className="product-list-container visible">
          <ProductList onHomeClick={handleHomeClick} />
        </div>
      )}
    </div>
  );
}

export default App;
