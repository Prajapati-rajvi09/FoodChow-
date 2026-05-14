import React from 'react';
import { useService } from '../context/ServiceContext';
import './header.css';

const Header = () => {
  const { selectedService, selectedTable, openServiceModal } = useService();

  const getServiceLabel = () => {
    switch (selectedService) {
      case 'dine-in':
        return selectedTable ? `🍽️ Table ${selectedTable}` : '🍽️ Dine In';
      case 'delivery': return '🚚 Delivery';
      case 'pickup': return '🛍️ Pickup';
      default: return 'Select Service';
    }
  };

  return (
    <header className="navbar">
      <div className="header-left">
        {/* Logo Section */}
        <div className="logo-container">
          <img
            src="/logo.png"
            alt="FoodChow Logo"
            className="logo"
          />
        </div>

        {/* Restaurant Info */}
        <div className="brand-details">
          <h1 className="restaurant-name">FoodChow</h1>
          <div className="location-box">
            <span className="location-icon">📍</span>
            <span className="location-text">Surat, Gujarat, India</span>
          </div>
        </div>
      </div>

      {/* Header Right - Action Buttons */}
      <div className="header-right">
        {/* Restaurant Status */}
        <div className="restaurant-status">
          <div className="status-badge">
            <span className="status-indicator"></span>
            <span className="status-text">Open</span>
          </div>
          <div className="timing">Open 24 Hours</div>
        </div>

        <button className="service-selector" onClick={openServiceModal}>
          {getServiceLabel()}
        </button>

        <button className="btn btn-book">Book Now</button>
        <div className="contact-info">
          <select className="country-select">
            <option value="+91">🇮🇳 +91 India</option>
            <option value="+1">🇺🇸 +1 USA</option>
            <option value="+44">🇬🇧 +44 UK</option>
            <option value="+61">🇦🇺 +61 Australia</option>
            <option value="+1">🇨🇦 +1 Canada</option>
            <option value="+33">🇫🇷 +33 France</option>
            <option value="+49">🇩🇪 +49 Germany</option>
            <option value="+39">🇮🇹 +39 Italy</option>
            <option value="+81">🇯🇵 +81 Japan</option>
            <option value="+86">🇨🇳 +86 China</option>
          </select>
          <div className="phone-wrapper">
            <span className="phone-icon">📞</span>
            <span className="phone-number">1234******</span>
          </div>
        </div>
      </div>

    </header>
  );
};

export default Header;
