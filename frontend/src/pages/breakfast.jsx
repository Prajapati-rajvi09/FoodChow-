import React, { useState } from 'react';
import { useService } from '../context/ServiceContext';
import { useCart } from '../context/CartContext';
import Cart from '../component/Cart';
import './mainmenu.css';

// User ke diye gaye API response ko mock data ki tarah use kar rahe hain
const apiResponse = {
  "message": "Records found",
  "data": JSON.stringify({
    "CategoryList": [
      {
        "CategryId": 1001,
        "CategryName": "Breakfast",
        "ItemListWidget": [
          { "ItemId": 101, "ItemName": "Poha Special", "Description": "Light flattened rice with peanuts, onions & spices", "Price": 80, "IsVeg": 1, "ItemImage": "" },
          { "ItemId": 102, "ItemName": "Masala Dosa", "Description": "Crispy rice crepe filled with spiced potato masala", "Price": 120, "IsVeg": 1 },
          { "ItemId": 103, "ItemName": "Idli Sambar", "Description": "4 Steamed rice cakes served with hot lentil soup", "Price": 100, "IsVeg": 1 },
          { "ItemId": 104, "ItemName": "Aloo Paratha", "Description": "Wheat flatbread stuffed with spiced potatoes (2 pcs)", "Price": 90, "IsVeg": 1 },
          { "ItemId": 105, "ItemName": "Ginger Tea (Chai)", "Description": "Refreshing hot tea with a hint of ginger & cardamom", "Price": 20, "IsVeg": 1 },
          { "ItemId": 106, "ItemName": "Filter Coffee", "Description": "Strong hot brewed coffee with fresh milk", "Price": 35, "IsVeg": 1 },
          { "ItemId": 107, "ItemName": "Rava Upma", "Description": "Semolina porridge with veggies and roasted nuts", "Price": 60, "IsVeg": 1 },
          { "ItemId": 108, "ItemName": "Medu Vada (2 pcs)", "Description": "Deep fried lentil donuts served with chutney & sambar", "Price": 90, "IsVeg": 1 },
          { "ItemId": 109, "ItemName": "Onion Uttapam", "Description": "Thick rice pancake topped with onions & green chilies", "Price": 110, "IsVeg": 1 },
          { "ItemId": 110, "ItemName": "Fresh Orange Juice", "Description": "100% pure squeezed orange juice", "Price": 70, "IsVeg": 1 }
        ]
      }
    ],
    "DealList": []
  })
};

const parsedData = JSON.parse(apiResponse.data);
const breakfastItems = parsedData.CategoryList.find(cat => cat.CategryName === "Breakfast")?.ItemListWidget.map(item => ({
  id: item.ItemId,
  name: item.ItemName,
  desc: item.Description,
  price: item.Price,
  type: item.IsVeg ? ['Veg'] : ['Non-Veg']
})) || [];

function Breakfast() {
  const { openServiceModal } = useService();
  const { setPendingItem } = useCart();
  const [search, setSearch] = useState('');

  const filtered = breakfastItems.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.desc.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddToCart = (item) => {
    setPendingItem(item);
    openServiceModal();
  };

  return (
    <div className="page-layout">
      <aside className="sidebar-right">
        <Cart />
      </aside>

      <main className="menu-content" style={{ borderRadius: "20px", overflow: "hidden" }}>
        <div className="mainmenu-wrapper">
          <div className="header-banner">
            <h1 style={{ color: '#ff6b35', fontSize: '2rem', fontWeight: '800' }}>Breakfast Specials 🍳</h1>
          </div>

          <div className="search-bar">
            <input
              type="text"
              placeholder="Search breakfast..."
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

          <div className="menu-grid">
            {filtered.length === 0 ? (
              <p style={{ textAlign: 'center', gridColumn: '1/-1', color: '#888' }}>
                No breakfast items found 😕
              </p>
            ) : (
              filtered.map(item => (
                <div className="menu-card" key={item.id}>
                  <div className="card-top">
                    <span className="item-emoji" style={{ fontSize: '2.5rem', marginBottom: '15px', display: 'block' }}></span>
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                  </div>

                  <div className="card-footer">
                    <span className="price-tag">Rs.{item.price.toFixed(2)}</span>

                    <button className="add-btn" onClick={() => handleAddToCart(item)}>
                      + Add
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Breakfast;
