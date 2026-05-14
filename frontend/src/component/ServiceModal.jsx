import React from 'react';
import { useService } from '../context/ServiceContext';
import './ServiceModal.css';

const ServiceModal = () => {
  const { isServiceModalOpen, closeServiceModal, selectService } = useService();

  if (!isServiceModalOpen) return null;

  const services = [
    { id: 'pickup', name: 'Pickup', icon: '🛍️', desc: 'I will pick up myself' },
    { id: 'dine-in', name: 'Dine In', icon: '🍽️', desc: 'I will eat at restaurant' },
    { id: 'delivery', name: 'Delivery', icon: '🚚', desc: 'Deliver to my doorstep' },
  ];

  return (
    <div className="modal-overlay" onClick={closeServiceModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={closeServiceModal}>&times;</button>
        <h2>Select Service Type</h2>
        <p>Please choose how you would like to receive your food</p>
        
        <div className="service-options">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="service-card"
              onClick={() => selectService(service.id)}
            >
              <span className="service-icon">{service.icon}</span>
              <h3>{service.name}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceModal;
