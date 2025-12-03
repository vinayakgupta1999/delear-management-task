import React, { createContext, useContext, useState } from 'react';
import { mockDealers } from '../data/mockData';

const DealerContext = createContext();

export const DealerProvider = ({ children }) => {
  const [dealers, setDealers] = useState(mockDealers);
  const [selectedDealer, setSelectedDealer] = useState(null);

  const updateDealer = (id, updatedData) => {
    setDealers(dealers.map(dealer => 
      dealer.id === id ? { ...dealer, ...updatedData } : dealer
    ));
  };

  const addDealer = (newDealer) => {
    const id = Math.max(...dealers.map(d => d.id), 0) + 1;
    setDealers([...dealers, { ...newDealer, id }]);
  };

  const deleteDealer = (id) => {
    setDealers(dealers.filter(dealer => dealer.id !== id));
  };

  return (
    <DealerContext.Provider value={{
      dealers,
      setDealers,
      selectedDealer,
      setSelectedDealer,
      updateDealer,
      addDealer,
      deleteDealer,
    }}>
      {children}
    </DealerContext.Provider>
  );
};

export const useDealerContext = () => {
  const context = useContext(DealerContext);
  if (!context) {
    throw new Error('useDealerContext must be used within DealerProvider');
  }
  return context;
};
