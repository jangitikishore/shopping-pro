import React, { createContext, useContext, useState, useEffect } from 'react';

const CompareContext = createContext();

const COMPARE_STORAGE_KEY = 'shopsphere_compare';

export const CompareProvider = ({ children }) => {
  const [compareItems, setCompareItems] = useState(() => {
    const saved = localStorage.getItem(COMPARE_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compareItems));
  }, [compareItems]);

  const addToCompare = (product) => {
    // Check if already in list
    const exists = compareItems.some((item) => item.id === product.id);
    if (exists) {
      return { success: false, message: 'Product already added to comparison' };
    }

    // Limit to 3 items for grid styling readability
    if (compareItems.length >= 3) {
      return { success: false, message: 'You can compare a maximum of 3 products.' };
    }

    setCompareItems((prev) => [...prev, product]);
    return { success: true, message: 'Added to comparison list!' };
  };

  const removeFromCompare = (productId) => {
    setCompareItems((prev) => prev.filter((item) => item.id !== productId));
    return { success: true, message: 'Removed from comparison' };
  };

  const clearCompare = () => {
    setCompareItems([]);
  };

  const isInCompare = (productId) => {
    return compareItems.some((item) => item.id === productId);
  };

  return (
    <CompareContext.Provider
      value={{
        compareItems,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
        compareCount: compareItems.length
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
};
