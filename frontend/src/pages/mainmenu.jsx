import React, { useState } from 'react';
import { useService } from '../context/ServiceContext';
import { useCart } from '../context/CartContext';
import Cart from '../component/Cart';
import './mainmenu.css';

// User ke diye gaye API response ko mock data ki tarah use kar rahe hain
const apiResponse = {
  "message": "No any records found!",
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
          { "ItemId": 261653, "ItemName": "Veg Korma", "Description": "Assorted vegetables in creamy gravy", "Price": 250, "IsVeg": 1 },
          { "ItemId": 261654, "ItemName": "Veg Balti", "Description": "Mixed veg in special Balti sauce", "Price": 250, "IsVeg": 1 },
          { "ItemId": 261655, "ItemName": "Chhole Masala", "Description": "Classic chickpea curry", "Price": 250, "IsVeg": 1 },
          { "ItemId": 261656, "ItemName": "Shabnam Curry", "Description": "Mushrooms and peas in rich gravy", "Price": 250, "IsVeg": 1 },
          { "ItemId": 261657, "ItemName": "Veg Kadhai", "Description": "Veg in spicy kadhai gravy", "Price": 250, "IsVeg": 1 },
          { "ItemId": 261658, "ItemName": "Veg Kolhapuri", "Description": "Spicy Maharashtrian veg curry", "Price": 250, "IsVeg": 1 },
          { "ItemId": 261659, "ItemName": "Veg Navratan Korma", "Description": "Nine gems veg in sweet creamy gravy", "Price": 250, "IsVeg": 1 },
          { "ItemId": 261660, "ItemName": "Veg Toofani", "Description": "Super spicy mixed veg curry", "Price": 260, "IsVeg": 1 },
          { "ItemId": 261661, "ItemName": "Veg Jaipuri", "Description": "Mixed veg with roasted papad", "Price": 260, "IsVeg": 1 },
          { "ItemId": 261662, "ItemName": "Palak Mushroom", "Description": "Spinach and mushroom curry", "Price": 270, "IsVeg": 1 },
          { "ItemId": 261663, "ItemName": "Palak Corn Masala", "Description": "Spinach and sweet corn curry", "Price": 270, "IsVeg": 1 },
          { "ItemId": 261664, "ItemName": "Methi Matar Malai", "Description": "Fenugreek and peas in creamy gravy", "Price": 270, "IsVeg": 1 },
          { "ItemId": 261665, "ItemName": "Veg Tawa Mehfil", "Description": "Special tawa style mixed veg", "Price": 280, "IsVeg": 1 },
          { "ItemId": 261666, "ItemName": "Veg Makhanwala", "Description": "Veg in buttery tomato gravy", "Price": 280, "IsVeg": 1 },
          { "ItemId": 261667, "ItemName": "Mushroom Masala", "Description": "Mushrooms in spicy gravy", "Price": 295, "IsVeg": 1 },
          { "ItemId": 261668, "ItemName": "Kaju Curry", "Description": "Cashews in rich spicy gravy", "Price": 300, "IsVeg": 1 },
          { "ItemId": 261669, "ItemName": "Kaju Masala", "Description": "Spiced roasted cashews curry", "Price": 300, "IsVeg": 1 },
          { "ItemId": 261670, "ItemName": "Malai Kofta", "Description": "Paneer balls in creamy white gravy", "Price": 310, "IsVeg": 1 },
          { "ItemId": 261671, "ItemName": "Lychee Arora", "Description": "Exotic lychee and paneer curry", "Price": 350, "IsVeg": 1 }
        ]
      },
      {
        "CategryId": 46629,
        "CategryName": "Pratik Sub Category 1",
        "ItemListWidget": [
          { "ItemId": 325478, "ItemName": "Pratik item1", "Description": "Special chef item", "Price": 100, "IsVeg": 1 }
        ]
      }
    ],
    "DealList": [
      { "DealId": 478, "DealName": "SS", "DealDesc": "Special Deal", "DealPrice": 250 },
      { "DealId": 489, "DealName": "Combo Special Curry", "DealDesc": "Best Value Combo", "DealPrice": 500 }
    ]
  })
};

const parsedData = JSON.parse(apiResponse.data);

// Formatting data for our component
const menuData = {
  Deals: parsedData.DealList.map(deal => ({
    id: deal.DealId,
    name: deal.DealName,
    desc: deal.DealDesc,
    price: deal.DealPrice,
    type: ['Deal']
  })),
};

parsedData.CategoryList.forEach(cat => {
  menuData[cat.CategryName] = cat.ItemListWidget.map(item => ({
    id: item.ItemId,
    name: item.ItemName,
    desc: item.Description || "Delicious " + item.ItemName,
    price: item.Price || (item.SizeListWidget && item.SizeListWidget[0] ? item.SizeListWidget[0].Price : 0),
    type: item.IsVeg ? ['Veg'] : ['Non-Veg']
  }));
});

const categories = Object.keys(menuData);

function Mainmenu() {
  const { openServiceModal } = useService();
  const { setPendingItem } = useCart();
  const [activeCategory, setActiveCategory] = useState(categories[0] || 'Deals');
  const [search, setSearch] = useState('');

  const handleAddToCart = (item) => {
    setPendingItem(item); // Set as pending first
    openServiceModal(); // Open modal for confirmation
  };

  return (
    <div className="page-layout">
      {/* Right Sidebar - Cart */}
      <aside className="sidebar-right">
        <Cart />
      </aside>

      {/* Main Content */}
      <main className="menu-content" style={{ borderRadius: "20px", overflow: "hidden" }}>
        <div className="mainmenu-wrapper">
          {/* Banner Title */}
          <div className="header-banner">
            <h1 style={{ color: '#ff6b35', fontSize: '2rem', fontWeight: '800' }}>Today's Specials 🍛</h1>
          </div>

          {/* Search Bar */}
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search dishes..."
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

          {/* Category Pills */}
          <div className="category-pills">
            {categories.map(cat => (
              <button
                key={cat}
                className={`pill-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => {
                  setActiveCategory(cat);
                  const element = document.getElementById(cat.replace(/\s+/g, '-').toLowerCase());
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {categories.map(cat => {
            const filtered = menuData[cat].filter(item =>
              item.name.toLowerCase().includes(search.toLowerCase()) ||
              item.desc.toLowerCase().includes(search.toLowerCase())
            );

            if (filtered.length === 0 && search !== '') return null;

            return (
              <div key={cat} className="menu-section" id={cat.replace(/\s+/g, '-').toLowerCase()}>
                <h2 className="section-title">
                  {cat} <span className="item-count">({filtered.length})</span>
                </h2>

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
                          <span className="price-current">Rs.{item.price.toFixed(2)}</span>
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
        </div>
      </main>
    </div>
  );
}

export default Mainmenu;