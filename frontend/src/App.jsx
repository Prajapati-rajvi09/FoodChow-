import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from "./component/header";
import Navbar from "./component/navbar";
import Mainmenu from "./pages/mainmenu";
import Breakfast from "./pages/breakfast";
import Lunch from "./pages/lunch";
import Dinner from "./pages/dinner";
import Checkout from "./pages/Checkout";
import Footer from "./component/footer";
import { ServiceProvider } from './context/ServiceContext';
import { CartProvider } from './context/CartContext';
import ServiceModal from './component/ServiceModal';
import TableModal from './component/TableModal';
import PickupModal from './component/PickupModal';
import DeliveryModal from './component/DeliveryModal';
import './App.css'

function App() {
  return (
    <CartProvider>
      <ServiceProvider>
        <div className="app">
        {/* Header & Navbar har page pe dikhenge */}
        <Header />
        <Navbar />

        {/* Page content routes ke hisaab se badle ga */}
        <Routes>
          <Route path="/" element={<Mainmenu />} />
          <Route path="/breakfast" element={<Breakfast />} />
          <Route path="/lunch" element={<Lunch />} />
          <Route path="/dinner" element={<Dinner />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>

        <Footer />
        
        {/* Global Service Selection Modal */}
        <ServiceModal />
        <TableModal />
        <PickupModal />
        <DeliveryModal />
      </div>
    </ServiceProvider>
  </CartProvider>
  );
}

export default App;
