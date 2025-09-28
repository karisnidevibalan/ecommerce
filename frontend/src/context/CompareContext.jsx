import React, { createContext, useState, useContext, useEffect } from "react";

const CompareContext = createContext();

// Custom hook - exported separately to fix Fast Refresh
const useCompare = () => {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
};

const CompareProvider = ({ children }) => {
  const [compareList, setCompareList] = useState([]);
  const [showMixedCategoryDialog, setShowMixedCategoryDialog] = useState(false);
  const [pendingProduct, setPendingProduct] = useState(null);
  const [isWidgetDismissed, setIsWidgetDismissed] = useState(false);
  const MAX_COMPARE_ITEMS = 4; // Limit to 4 items for comparison

  // Load compare items from localStorage on mount
  useEffect(() => {
    const savedCompareItems = localStorage.getItem('compareItems');
    if (savedCompareItems) {
      try {
        const parsedItems = JSON.parse(savedCompareItems);
        setCompareList(parsedItems);
      } catch (error) {
        console.error('Error parsing compare items from localStorage:', error);
      }
    }
  }, []);

  // Save compare items to localStorage whenever compareList changes
  useEffect(() => {
    localStorage.setItem('compareItems', JSON.stringify(compareList));
  }, [compareList]);

  const addToCompare = (product) => {
    try {
      // Check if product is already in compare list
      const isAlreadyInCompare = compareList.some(item => item._id === product._id);
      
      if (isAlreadyInCompare) {
        console.log('Product already in compare list:', product.name);
        return { success: false, message: 'Product already in compare list' };
      }

      // Check if we've reached the maximum limit
      if (compareList.length >= MAX_COMPARE_ITEMS) {
        console.log('Maximum compare items reached');
        return { success: false, message: `Maximum ${MAX_COMPARE_ITEMS} items allowed for comparison` };
      }

      // Check for mixed categories - show warning but allow addition
      if (compareList.length > 0) {
        const existingCategory = compareList[0].category;
        if (product.category !== existingCategory) {
          // Show warning dialog for mixed categories
          setPendingProduct(product);
          setShowMixedCategoryDialog(true);
          // Add the product anyway, but show the warning
          setCompareList(prev => [...prev, product]);
          console.log('Added mixed category product with warning:', product.name);
          return { 
            success: true, 
            message: `${product.name} added to compare list (${compareList.length + 1}/${MAX_COMPARE_ITEMS}) - Mixed categories detected`,
            showDialog: true
          };
        }
      }

      setCompareList(prev => [...prev, product]);
      console.log('Added to compare:', product.name);
      return { success: true, message: `${product.name} added to compare list (${compareList.length + 1}/${MAX_COMPARE_ITEMS})` };
    } catch (error) {
      console.error('Error adding to compare:', error);
      return { success: false, message: 'Error adding to compare list' };
    }
  };

  const removeFromCompare = (productId) => {
    try {
      setCompareList(prev => prev.filter(item => item._id !== productId));
      console.log('Removed from compare:', productId);
      return { success: true, message: 'Product removed from compare list' };
    } catch (error) {
      console.error('Error removing from compare:', error);
      return { success: false, message: 'Error removing from compare list' };
    }
  };

  const clearCompare = () => {
    try {
      setCompareList([]);
      console.log('Compare list cleared');
      return { success: true, message: 'Compare list cleared' };
    } catch (error) {
      console.error('Error clearing compare list:', error);
      return { success: false, message: 'Error clearing compare list' };
    }
  };

  const isInCompare = (productId) => {
    return compareList.some(item => item._id === productId);
  };

  const getCompareCount = () => {
    return compareList.length;
  };

  const confirmMixedCategory = () => {
    if (pendingProduct) {
      setCompareList(prev => [...prev, pendingProduct]);
      console.log('Added mixed category product:', pendingProduct.name);
    }
    setShowMixedCategoryDialog(false);
    setPendingProduct(null);
    return { 
      success: true, 
      message: `${pendingProduct?.name} added to compare list (${compareList.length + 1}/${MAX_COMPARE_ITEMS})` 
    };
  };

  const cancelMixedCategory = () => {
    setShowMixedCategoryDialog(false);
    setPendingProduct(null);
  };

  const dismissWidget = () => {
    setIsWidgetDismissed(true);
  };

  const showWidget = () => {
    setIsWidgetDismissed(false);
  };

  const value = {
    compareList,
    addToCompare,
    removeFromCompare,
    clearCompare,
    isInCompare,
    getCompareCount,
    maxCompareItems: MAX_COMPARE_ITEMS,
    showMixedCategoryDialog,
    pendingProduct,
    confirmMixedCategory,
    cancelMixedCategory,
    isWidgetDismissed,
    dismissWidget,
    showWidget
  };

  return (
    <CompareContext.Provider value={value}>
      {children}
    </CompareContext.Provider>
  );
};

// Export the hook separately and provider as default
export { useCompare };
export default CompareProvider;
