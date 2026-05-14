import React, { useState } from 'react';
import { useService } from '../context/ServiceContext';
import { useCart } from '../context/CartContext';
import Cart from '../component/Cart';
import './mainmenu.css';

// User provided JSON API structure
const apiResponse = {
  "message": "Records found",
  "data": JSON.stringify({
    "CategoryList": [
      {
        "CategryId": 37589,
        "CategryName": "Veg Curries",
        "ItemListWidget": [
          { "ItemId": 261645, "ItemName": "Gobhi Matar Masala", "Description": "Fresh cauliflower and peas", "Price": 190, "IsVeg": 1 },
          { "ItemId": 261646, "ItemName": "Sev Tomato", "Description": "Spicy tomato curry with sev", "Price": 120, "IsVeg": 1 },
          { "ItemId": 261647, "ItemName": "Aloo Matar", "Description": "Potatoes and peas curry", "Price": 190, "IsVeg": 1 },
          { "ItemId": 261648, "ItemName": "Jeera Aloo", "Description": "Cumin flavored potatoes", "Price": 190, "IsVeg": 1 },
          { "ItemId": 261649, "ItemName": "Dahi Tikhari", "Description": "Traditional Gujarati spicy yogurt curry", "Price": 190, "IsVeg": 1 },
          { "ItemId": 261650, "ItemName": "Veg Jalfrezi", "Description": "Mixed vegetables in spicy tangy sauce", "Price": 220, "IsVeg": 1 },
          { "ItemId": 261651, "ItemName": "Amritsari Chhole", "Description": "Spicy chickpeas Amritsari style", "Price": 240, "IsVeg": 1 },
          { "ItemId": 261652, "ItemName": "Jodhpuri Dum Aloo", "Description": "Spicy baby potatoes Jodhpur style", "Price": 240, "IsVeg": 1 },
          { "ItemId": 261668, "ItemName": "Kaju Curry", "Description": "Cashews in rich spicy gravy", "Price": 300, "IsVeg": 1 },
          { "ItemId": 261670, "ItemName": "Malai Kofta", "Description": "Paneer balls in creamy white gravy", "Price": 310, "IsVeg": 1 }
        ]
      }
    ],
    "DealList": []
  })
};

const parsedData = JSON.parse(apiResponse.data);

// Formatting data for our component
const menuData = {};
parsedData.CategoryList.forEach(cat => {
  menuData[cat.CategryName] = cat.ItemListWidget.map(item => ({
    id: item.ItemId,
    name: item.ItemName,
    desc: item.Description || "Delicious " + item.ItemName,
    price: item.Price || 0,
    type: item.IsVeg ? ['Veg'] : ['Non-Veg']
  }));
});

const categories = Object.keys(menuData);

function Dinner() {
  const { openServiceModal } = useService();
  const { setPendingItem } = useCart();
  const [activeCategory, setActiveCategory] = useState(categories[0] || '');
  const [search, setSearch] = useState('');

  const handleAddToCart = (item) => {
    setPendingItem(item);
    openServiceModal();
  };

  return (
    <div className="page-layout" style={{ borderRadius: "20px" }}>
      <aside className="sidebar-right" style={{ borderRadius: "20px", overflow: "hidden" }}>
        <Cart />
      </aside>

      <main className="menu-content" style={{ borderRadius: "20px", overflow: "hidden" }}>
        <div className="mainmenu-wrapper">
          {/* Banner Title - Simple like other pages */}
          <div className="header-banner">
            <h1 style={{ color: '#ff6b35', fontSize: '2rem', fontWeight: '800' }}>Dinner Specials 🍲</h1>
          </div>

          {/* Search Bar */}
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search dinner..."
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

          {categories.map(cat => {
            const filtered = menuData[cat].filter(item =>
              item.name.toLowerCase().includes(search.toLowerCase()) ||
              item.desc.toLowerCase().includes(search.toLowerCase())
            );

            if (filtered.length === 0 && search !== '') return null;
            if (activeCategory !== 'All' && activeCategory !== '' && activeCategory !== cat) return null;

            return (
              <div key={cat} className="menu-section">
                <div className="menu-grid">
                  {filtered.map(item => (
                    <div className="menu-card" key={item.id}>
                      <div className="card-body">
                        <h3 className="item-name">{item.name}</h3>
                        <p className="item-desc">{item.desc}</p>
                        <div className="item-types">
                          {item.type.map(t => (
                            <span key={t} className="type-tag">● {t}</span>
                          ))}
                        </div>
                      </div>
                      <div className="card-footer">
                        <div className="price-block">
                          <span className="price-current">Rs.{Number(item.price).toFixed(2)}</span>
                        </div>

                        <button className="add-btn" onClick={() => handleAddToCart(item)}>
                          + Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {search !== '' && categories.every(cat =>
            menuData[cat].filter(item =>
              item.name.toLowerCase().includes(search.toLowerCase()) ||
              item.desc.toLowerCase().includes(search.toLowerCase())
            ).length === 0
          ) && (
              <p className="no-result" style={{ textAlign: 'center' }}>No dinner items found.</p>
            )}
        </div>
      </main>
    </div>
  );
}

export default Dinner;