import React from 'react';
import { useService } from '../context/ServiceContext';
import './PickupModal.css';

const PickupModal = () => {
  const { isPickupModalOpen, closePickupModal, openServiceModal, openTableModal, confirmSelection, selectedService } = useService();

  if (!isPickupModalOpen) return null;

  const handleBack = () => {
    closePickupModal();
    if (selectedService === 'dine-in') {
      openTableModal();
    } else {
      openServiceModal();
    }
  };

  return (
    <div className="modal-overlay" onClick={closePickupModal}>
      <div className="pickup-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="pickup-modal-header">
          <button className="back-btn" onClick={handleBack}>
            <span className="arrow-left">←</span>
          </button>
          <h2 style={{ marginRight: "100px" }}> 
            {selectedService === 'dine-in' ? 'Dine In Confirmation' : 'Pickup Confirmation'}
          </h2>
          <button className="close-btn" onClick={closePickupModal}>&times;</button>
        </div>

        <div className="pickup-modal-body">
          <div className="pickup-icon">🛍️</div>
          <h3>When Would You Like Order?</h3>
          <p>Please confirm your pickup order to add items to your cart.</p>

          <div className="pickup-actions">
            <button className="btn-cancel" onClick={closePickupModal}>
              Cancel
            </button>
            <button className="btn-confirm" onClick={confirmSelection}>
              Confirm & Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PickupModal;
