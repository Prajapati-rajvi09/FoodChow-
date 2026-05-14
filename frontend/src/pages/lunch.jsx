import React, { useState } from 'react';
import { useService } from '../context/ServiceContext';
import { useCart } from '../context/CartContext';
import Cart from '../component/Cart';
import './mainmenu.css';

// Using the same API data structure
const apiResponse = {
  "message": "Records found",
  "data": JSON.stringify({
    "CategoryList": [
      {
        "CategryId": 2001,
        "CategryName": "Lunch Special",
        "ItemListWidget": [
          { "ItemId": 501, "ItemName": "Executive Veg Thali", "Description": "2 Sabzi, Dal, Rice, 3 Roti, Sweet, Papad & Buttermilk", "Price": 220, "IsVeg": 1 },
          { "ItemId": 502, "ItemName": "Deluxe Thali", "Description": "Paneer Sabzi, Mix Veg, Dal Fry, Jeera Rice, 4 Butter Roti, Gulab Jamun", "Price": 280, "IsVeg": 1 },
          { "ItemId": 503, "ItemName": "Mini Lunch Box", "Description": "1 Sabzi, Dal, Rice, 2 Roti", "Price": 150, "IsVeg": 1 },
          { "ItemId": 504, "ItemName": "Paneer Lunch Combo", "Description": "Paneer Butter Masala + Jeera Rice + 2 Butter Naan", "Price": 250, "IsVeg": 1 },
          { "ItemId": 505, "ItemName": "Gujarati Fixed Lunch", "Description": "Rotlo, Baingan Bharta, Sev Tameta, Khichdi Kadhi", "Price": 200, "IsVeg": 1 }
        ]
      }
    ]
  })
};

const parsedData = JSON.parse(apiResponse.data);
const lunchItems = parsedData.CategoryList[0].ItemListWidget;

function Lunch() {
  const { openServiceModal } = useService();
  const { setPendingItem } = useCart();
  const [search, setSearch] = useState('');

  const filtered = lunchItems.filter(item =>
    item.ItemName.toLowerCase().includes(search.toLowerCase()) ||
    item.Description.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddToCart = (item) => {
    // Converting ItemName to name and Price to price for consistency
    setPendingItem({
      id: item.ItemId,
      name: item.ItemName,
      price: item.Price
    });
    openServiceModal();
  };

  return (
    <div className="page-layout">
      <aside className="sidebar-right">
        <Cart />
      </aside>

      <main className="menu-content" style={{ borderRadius: "20px", overflow: "hidden" }}>
        <div className="mainmenu-wrapper">
          <div className="header-banner" style={{ marginBottom: '30px', textAlign: 'center' }}>
            <h1 style={{ color: '#ff6b35', fontSize: '2.2rem', fontWeight: '800' }}>Lunch Specials 🍱</h1>
          </div>

          {/* Search Bar */}
          <div className="search-bar" style={{ margin: '0 auto 30px' }}>
            <input
              type="text"
              placeholder="Search lunch..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <div className="search-icon-wrapper">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
          </div>

          <div className="menu-section">
            <h2 className="section-title">
              Lunch Menu <span className="item-count">({filtered.length})</span>
            </h2>

            <div className="menu-grid">
              {filtered.map(item => (
                <div className="menu-card" key={item.ItemId}>
                  <div className="card-body">
                    <h3 className="item-name">{item.ItemName}</h3>
                    <p className="item-desc">{item.Description}</p>
                    <div className="item-types">
                      <span className="type-tag">● {item.IsVeg ? 'Veg' : 'Non-Veg'}</span>
                      <span className="type-tag">● Lunch</span>
                    </div>
                  </div>
                  <div className="card-footer">
                    <div className="price-block">
                      <span className="price-current">Rs.{item.Price.toFixed(2)}</span>
                    </div>

                    <button className="add-btn" onClick={() => handleAddToCart(item)}>
                      + Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Lunch;
