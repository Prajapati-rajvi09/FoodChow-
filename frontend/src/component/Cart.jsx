import React from 'react';
import { useCart } from '../context/CartContext';
import { useService } from '../context/ServiceContext';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const { cartItems, addToCart, removeFromCart, deleteItem, getCartTotal } = useCart();
  const { selectedService, selectedTable } = useService();
  const navigate = useNavigate();

  const subtotal = getCartTotal();
  const tax = subtotal * 0.05; // 5% GST
  const total = subtotal + tax;

  if (cartItems.length === 0) {
    return (
      <div className="cart-container empty">
        <div className="cart-header">
          <h2>My Order</h2>
        </div>
        <div className="empty-cart-content">
          <div className="empty-cart-icon">🛒</div>
          <p>Your cart is empty</p>
          <span>Add some delicious items to get started!</span>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>My Order</h2>
        {selectedService && (
          <div className="cart-service-info">
            <span className="service-tag">{selectedService === 'dine-in' ? `🍽️ Table ${selectedTable || '?'}` : `🛍️ ${selectedService}`}</span>
          </div>
        )}
      </div>

      <div className="cart-items">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="item-info">
              <span className="item-name">{item.name}</span>
              <span className="item-price">Rs.{(item.price * item.quantity).toFixed(2)}</span>
            </div>
            <div className="item-controls">
              <button onClick={() => deleteItem(item.id)} className="delete-item-btn" title="Delete Item">
                🗑️
              </button>
              <div className="qty-selector">
                <button onClick={() => removeFromCart(item.id)} className="qty-btn">−</button>
                <span className="qty-val">{item.quantity}</span>
                <button onClick={() => addToCart(item)} className="qty-btn">+</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>Rs.{subtotal.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>GST (5%)</span>
          <span>Rs.{tax.toFixed(2)}</span>
        </div>
        <div className="summary-row total">
          <span>Total Amount</span>
          <span>Rs.{total.toFixed(2)}</span>
        </div>
      </div>

      <button className="checkout-btn" onClick={() => navigate('/checkout')}>
        Proceed to Checkout
      </button>
    </div>
  );
};

export default Cart;
