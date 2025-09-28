import React from 'react';
import { useCompare } from '../context/CompareContext';
import './MixedCategoryDialog.css';

const MixedCategoryDialog = () => {
  const { 
    showMixedCategoryDialog, 
    pendingProduct, 
    cancelMixedCategory,
    compareList 
  } = useCompare();

  if (!showMixedCategoryDialog || !pendingProduct) {
    return null;
  }

  const existingCategory = compareList.length > 0 ? compareList[0].category : '';

  return (
    <div className="mixed-category-overlay">
      <div className="mixed-category-dialog">
        <div className="dialog-header">
          <h3>✅ Product Added - Mixed Categories</h3>
        </div>
        
        <div className="dialog-content">
          <div className="product-info">
            <img 
              src={pendingProduct.images?.[0] || '/api/placeholder/80/80'} 
              alt={pendingProduct.name}
              className="product-thumbnail"
            />
            <div className="product-details">
              <h4>{pendingProduct.name}</h4>
              <p className="category-info">
                <span className="new-category">Category: {pendingProduct.category}</span>
              </p>
            </div>
          </div>
          
          <div className="warning-message">
            <p>
              ✅ <strong>{pendingProduct.name}</strong> has been added to your comparison list.
            </p>
            <p>
              📝 <strong>Note:</strong> You're now comparing <strong>{pendingProduct.category}</strong> 
              with <strong>{existingCategory}</strong> products. Mixed categories may show different 
              specifications and features.
            </p>
          </div>

          <div className="current-list">
            <h5>Current compare list ({compareList.length}/4):</h5>
            <div className="current-products">
              {compareList.map((product, index) => (
                <div key={product._id} className="current-product">
                  <img 
                    src={product.images?.[0] || '/api/placeholder/40/40'} 
                    alt={product.name}
                  />
                  <span>{product.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="dialog-actions">
          <button 
            className="btn-ok" 
            onClick={cancelMixedCategory}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

export default MixedCategoryDialog;