import React, { useState } from 'react';
import { useService } from '../context/ServiceContext';
import './DeliveryModal.css';

const DeliveryModal = () => {
  const { isDeliveryModalOpen, closeDeliveryModal, openServiceModal, confirmSelection } = useService();
  const [addressType, setAddressType] = useState('Work');
  const [searchQuery, setSearchQuery] = useState('Rajhans Multiplex Surat');
  const [streetName, setStreetName] = useState('');
  const [landmark, setLandmark] = useState('');
  const [mapUrl, setMapUrl] = useState(`https://maps.google.com/maps?q=Rajhans%20Multiplex%20Surat&t=&z=15&ie=UTF8&iwloc=&output=embed`);

  if (!isDeliveryModalOpen) return null;

  const updateMap = (q, s, l) => {
    const fullQuery = `${q} ${s} ${l}`.trim();
    if (fullQuery.length > 3) {
      setMapUrl(`https://maps.google.com/maps?q=${encodeURIComponent(fullQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`);
    }
  };

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    updateMap(val, streetName, landmark);
  };

  const handleStreetChange = (e) => {
    const val = e.target.value;
    setStreetName(val);
    updateMap(searchQuery, val, landmark);
  };

  const handleLandmarkChange = (e) => {
    const val = e.target.value;
    setLandmark(val);
    updateMap(searchQuery, streetName, val);
  };

  return (
    <div className="modal-overlay" onClick={closeDeliveryModal}>
      <div className="delivery-modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="delivery-modal-header">
          <button className="header-btn back-btn" onClick={() => { closeDeliveryModal(); openServiceModal(); }}>
            ←
          </button>
          <h2>Home Delivery</h2>
          <button className="header-btn close-btn" onClick={closeDeliveryModal}>
            ×
          </button>
        </div>

        <div className="delivery-modal-body">
          {/* Search Location */}
          <div className="search-location-container">
            <div className="search-input-wrapper">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search Location"
                value={searchQuery}
                onChange={handleSearch}
              />
            </div>
            <button className="locate-btn" title="Current Location">
              🎯
            </button>
          </div>

          {/* Real-time Map Preview */}
          <div className="map-container">
            <div className="real-map-wrapper">
              <iframe
                title="Delivery Location"
                src={mapUrl}
                width="100%"
                height="250"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
              <div className="custom-map-pin">📍</div>
            </div>
            <button className="larger-map-btn">View Larger Map</button>
          </div>

          {/* Address Inputs */}
          <div className="address-form">
            <input
              type="text"
              placeholder="Building/Block No. or Street Name (optional)"
              className="address-input"
              value={streetName}
              onChange={handleStreetChange}
            />
            <input
              type="text"
              placeholder="Nearest Landmark or Locality (optional)"
              className="address-input"
              value={landmark}
              onChange={handleLandmarkChange}
            />
          </div>

          {/* Address Type Selector */}
          <div className="address-type-selector">
            <button
              className={`type-btn ${addressType === 'Home' ? 'active' : ''}`}
              onClick={() => setAddressType('Home')}
            >
              🏠 Home
            </button>
            <button
              className={`type-btn ${addressType === 'Work' ? 'active' : ''}`}
              onClick={() => setAddressType('Work')}
            >
              💼 Work
            </button>
            <button
              className={`type-btn ${addressType === 'Hotel' ? 'active' : ''}`}
              onClick={() => setAddressType('Hotel')}
            >
              🏢 Hotel
            </button>
            <button
              className={`type-btn ${addressType === 'Other' ? 'active' : ''}`}
              onClick={() => setAddressType('Other')}
            >
              📍 Other
            </button>
          </div>

          {/* Save Button */}
          <button className="save-address-btn" onClick={confirmSelection}>
            Save Address
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeliveryModal;
