import React from 'react';
import { Link } from 'react-router-dom';
import './footer.css';

function Footer() {
  return (
    <footer className="footer-wrapper">
      <div className="footer-bottom">
        <p> {new Date().getFullYear()} <span>FoodChow</span>. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
