import React, { createContext, useState, useContext } from 'react';
import { useCart } from './CartContext';

const ServiceContext = createContext();

export const ServiceProvider = ({ children }) => {
  const { confirmPendingItem, setPendingItem } = useCart();
  const [selectedService, setSelectedService] = useState(null);
  const [selectedTable, setSelectedTable] = useState(null);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [isPickupModalOpen, setIsPickupModalOpen] = useState(false);
  const [isDeliveryModalOpen, setIsDeliveryModalOpen] = useState(false);

  const openServiceModal = () => setIsServiceModalOpen(true);
  
  const closeServiceModal = (isTransition = false) => {
    setIsServiceModalOpen(false);
    if (!isTransition) {
      setPendingItem(null);
    }
  };

  const openTableModal = () => setIsTableModalOpen(true);
  const closeTableModal = () => {
    setIsTableModalOpen(false);
    setPendingItem(null);
  };

  const openPickupModal = () => setIsPickupModalOpen(true);
  const closePickupModal = () => {
    setIsPickupModalOpen(false);
    setPendingItem(null);
  };

  const openDeliveryModal = () => setIsDeliveryModalOpen(true);
  const closeDeliveryModal = () => {
    setIsDeliveryModalOpen(false);
    setPendingItem(null);
  };

  const selectService = (service) => {
    setSelectedService(service);
    if (service === 'dine-in') {
      closeServiceModal(true);
      openTableModal();
    } else if (service === 'pickup') {
      closeServiceModal(true);
      openPickupModal();
    } else if (service === 'delivery') {
      closeServiceModal(true);
      openDeliveryModal();
    } else {
      closeServiceModal(true);
      confirmPendingItem();
    }
  };

  const selectTable = (table) => {
    setSelectedTable(table);
    setIsTableModalOpen(false); // Transition to confirmation modal
    openPickupModal(); // Reuse the confirmation modal logic
  };

  const confirmSelection = () => {
    setIsTableModalOpen(false);
    setIsPickupModalOpen(false);
    setIsDeliveryModalOpen(false);
    confirmPendingItem();
  };

  const ensureServiceSelected = () => {
    if (!selectedService) {
      openServiceModal();
      return false;
    }
    if (selectedService === 'dine-in' && !selectedTable) {
      openTableModal();
      return false;
    }
    return true;
  };

  return (
    <ServiceContext.Provider value={{ 
      selectedService, 
      selectService, 
      selectedTable,
      selectTable,
      ensureServiceSelected,
      isServiceModalOpen, 
      openServiceModal, 
      closeServiceModal,
      isTableModalOpen,
      openTableModal,
      closeTableModal,
      isPickupModalOpen,
      openPickupModal,
      closePickupModal,
      isDeliveryModalOpen,
      openDeliveryModal,
      closeDeliveryModal,
      confirmSelection
    }}>
      {children}
    </ServiceContext.Provider>
  );
};

export const useService = () => useContext(ServiceContext);
