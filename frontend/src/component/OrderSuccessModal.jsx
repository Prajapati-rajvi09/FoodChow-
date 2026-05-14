import React from 'react';
import { useNavigate } from 'react-router-dom';
import './OrderSuccessModal.css';

const OrderSuccessModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleDone = () => {
    onClose();
    navigate('/');
  };

  const orderId = Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="order-modal-overlay">
      <div className="order-modal-content">
        <div className="success-icon-wrapper">
          <div className="success-check">✓</div>
        </div>
        
        <h2 className="success-title">Order Placed!</h2>
        <p className="success-message">Your delicious meal is being prepared with love.</p>
        
        <div className="order-info-box">
          <span className="order-id-label">Order ID</span>
          <span className="order-id-value">#FC-{orderId}</span>
        </div>

        <p className="arrival-text">Estimated Arrival: <strong>25-30 Mins</strong></p>

        <button className="btn-done" onClick={handleDone}>
          Done
        </button>
      </div>
    </div>
  );
};

export default OrderSuccessModal;
