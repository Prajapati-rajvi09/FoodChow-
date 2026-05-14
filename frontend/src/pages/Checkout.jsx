import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useService } from '../context/ServiceContext';
import { useNavigate } from 'react-router-dom';
import OrderSuccessModal from '../component/OrderSuccessModal';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { selectedService, selectedTable } = useService();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const subtotal = getCartTotal();
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  const handlePlaceOrder = () => {
    setShowModal(true);
    // Note: clearCart should ideally happen after they click "Done" in the modal
    // but the user wants the modal on "Place Order".
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty!</h2>
        <button onClick={() => navigate('/')}>Go Back to Menu</button>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <div className="checkout-card">
        <h1 className="checkout-title">Checkout</h1>
        
        <div className="checkout-section">
          <h3>Order Summary</h3>
          <div className="order-items">
            {cartItems.map(item => (
              <div key={item.id} className="order-item">
                <span>{item.name} x {item.quantity}</span>
                <span>Rs.{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="checkout-section">
          <h3>Service Details</h3>
          <div className="service-info-card">
            <p><strong>Service Type:</strong> {selectedService?.toUpperCase()}</p>
            {selectedService === 'dine-in' && <p><strong>Table Number:</strong> {selectedTable}</p>}
            {selectedService === 'delivery' && <p><strong>Delivery to:</strong> Your Saved Address</p>}
          </div>
        </div>

        <div className="checkout-section">
          <h3>Payment Summary</h3>
          <div className="payment-details">
            <div className="payment-row">
              <span>Subtotal</span>
              <span>Rs.{subtotal.toFixed(2)}</span>
            </div>
            <div className="payment-row">
              <span>GST (5%)</span>
              <span>Rs.{tax.toFixed(2)}</span>
            </div>
            <div className="payment-row grand-total">
              <span>Grand Total</span>
              <span>Rs.{total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="checkout-actions">
          <button className="btn-back" onClick={() => navigate(-1)}>Back</button>
          <button className="btn-place-order" onClick={handlePlaceOrder}>Place Order</button>
        </div>
      </div>

      <OrderSuccessModal 
        isOpen={showModal} 
        onClose={() => {
          setShowModal(false);
          clearCart();
        }} 
      />
    </div>
  );
};

export default Checkout;
