import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiStar, FiCheck, FiBarChart2 } from 'react-icons/fi';
import { useCart } from '../context/cartContext';
import { useCompare } from '../context/CompareContext';
import { formatPrice } from '../utils/helpers';
import Product360Badge from './Product360Badge';
import { has360View } from '../utils/image360Utils';

const ProductCard = ({ product, showActions = true }) => {
  const { addToCart, wishlist, addToWishlist, removeFromWishlist, isInCart, getItemQuantityInCart } = useCart();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();

  // Check if product is in wishlist using context
  const isWishlisted = wishlist.some(item => item._id === product._id);
  
  // Check if product is in cart
  const inCart = isInCart(product._id);
  const cartQuantity = getItemQuantityInCart(product._id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      addToCart(product);
      console.log('Product added to cart:', product.name);
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      if (isWishlisted) {
        removeFromWishlist(product._id);
        console.log('Removed from wishlist:', product.name);
      } else {
        addToWishlist(product);
        console.log('Added to wishlist:', product.name);
      }
    } catch (error) {
      console.error('Error updating wishlist:', error);
    }
  };

  const handleAddToCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // If product is already in compare, remove it on any click
    if (isInCompare(product._id)) {
      const result = removeFromCompare(product._id);
      if (result.success) {
        // Visual feedback for removal
        const button = e.target.closest('button');
        if (button) {
          button.style.transform = 'scale(0.95)';
          setTimeout(() => {
            button.style.transform = 'scale(1)';
          }, 150);
        }
        
        // Show removal notification
        const notification = document.createElement('div');
        notification.textContent = '✓ Removed from compare';
        notification.style.cssText = `
          position: fixed;
          top: 20px;
          right: 20px;
          background: #dc3545;
          color: white;
          padding: 0.75rem 1rem;
          border-radius: 6px;
          z-index: 10000;
          font-size: 0.875rem;
          animation: slideIn 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
          notification.style.animation = 'slideOut 0.3s ease-out';
          setTimeout(() => {
            if (notification.parentNode) {
              notification.parentNode.removeChild(notification);
            }
          }, 300);
        }, 2000);
      }
      return;
    }
    
    const result = addToCompare(product);
    if (result.success) {
      // Visual feedback - animate the button
      const button = e.target.closest('button');
      if (button) {
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
          button.style.transform = 'scale(1)';
        }, 150);
      }
      
      // Show subtle success feedback
      console.log(result.message);
      
      // Optional: Create a subtle notification
      const notification = document.createElement('div');
      notification.textContent = '✓ Added to compare';
      notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--success);
        color: white;
        padding: 0.75rem 1rem;
        border-radius: 6px;
        z-index: 10000;
        font-size: 0.875rem;
        animation: slideIn 0.3s ease-out;
      `;
      
      // Add animation keyframes
      if (!document.querySelector('#compare-notifications-style')) {
        const style = document.createElement('style');
        style.id = 'compare-notifications-style';
        style.textContent = `
          @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
          @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
          }
        `;
        document.head.appendChild(style);
      }
      
      document.body.appendChild(notification);
      
      // Remove notification after 3 seconds
      setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
          if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
          }
        }, 300);
      }, 2700);
      
    } else {
      // Show error with more user-friendly styling
      const errorNotification = document.createElement('div');
      errorNotification.textContent = `⚠️ ${result.message}`;
      errorNotification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--danger);
        color: white;
        padding: 0.75rem 1rem;
        border-radius: 6px;
        z-index: 10000;
        font-size: 0.875rem;
        animation: slideIn 0.3s ease-out;
      `;
      
      document.body.appendChild(errorNotification);
      
      setTimeout(() => {
        errorNotification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
          if (errorNotification.parentNode) {
            errorNotification.parentNode.removeChild(errorNotification);
          }
        }, 300);
      }, 3700);
    }
  };

  // Check if there are products from different categories in compare list
  const { compareList } = useCompare();
  const hasProductsFromSameCategory = compareList.some(item => item.category === product.category);
  const hasMixedCategories = compareList.length > 0 && compareList.some(item => item.category !== product.category);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FiStar key={i} fill="currentColor" />);
    }

    if (hasHalfStar) {
      stars.push(<FiStar key="half" fill="currentColor" style={{ opacity: 0.5 }} />);
    }

    for (let i = stars.length; i < 5; i++) {
      stars.push(<FiStar key={i} />);
    }

    return stars;
  };

  // Function to get the correct image URL
  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith('http')) return imagePath;
    const cleanPath = imagePath.startsWith('uploads/') ? imagePath.substring(8) : imagePath;
    return `http://localhost:5000/uploads/${cleanPath}`;
  };

  // Create a luxury-themed fallback image
  const createFallbackImage = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 300;
    canvas.height = 250;
    const ctx = canvas.getContext('2d');
    
    // Black background
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, 300, 250);
    
    // Gold border
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, 300, 250);
    
    // Gold text
    ctx.fillStyle = '#D4AF37';
    ctx.font = 'bold 16px Inter, Arial';
    ctx.textAlign = 'center';
    ctx.fillText('No Image', 150, 125);
    
    return canvas.toDataURL();
  };

  return (
    <div 
      className="product-card"
      style={{
        background: '#FFFFFF',
        border: '1px solid #E5E5E5',
        borderRadius: '8px',
        boxShadow: '0 2px 8px 0 rgb(0 0 0 / 0.15)',
        transition: 'all 0.3s ease',
        overflow: 'hidden',
        position: 'relative',
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = '0 10px 25px -5px rgb(0 0 0 / 0.25)';
        e.currentTarget.style.borderColor = '#D4AF37';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 8px 0 rgb(0 0 0 / 0.15)';
        e.currentTarget.style.borderColor = '#E5E5E5';
      }}
    >
      {/* Product Image Container */}
      <div 
        className="product-image-container" 
        style={{ 
          position: 'relative', 
          overflow: 'hidden',
          borderRadius: '8px 8px 0 0',
          transformOrigin: 'center center'
        }}
      >
        <Link to={`/product/${product._id}`}>
          <div style={{ 
            width: '100%',
            height: '250px',
            overflow: 'hidden',
            transition: 'transform 0.3s ease',
            transformOrigin: 'center center'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
          >
            {getImageUrl(product.image) ? (
              <img
                src={getImageUrl(product.image)}
                alt={product.name}
                className="product-image"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
                onError={(e) => {
                  console.error('Original image failed to load:', e.target.src);
                  if (!e.target.src.startsWith('data:')) {
                    e.target.src = createFallbackImage();
                  }
                }}
                onLoad={() => {
                  console.log('Image loaded successfully:', product.name);
                }}
              />
            ) : (
              <img
                src={createFallbackImage()}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            )}
          </div>
        </Link>

        {/* In Cart Badge */}
        {inCart && (
          <div style={{
            position: 'absolute',
            top: '10px',
            left: '10px',
            backgroundColor: '#10B981',
            color: 'white',
            padding: '4px 8px',
            borderRadius: '12px',
            fontSize: '0.75rem',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            zIndex: 2
          }}>
            <FiCheck size={12} />
            In Cart ({cartQuantity})
          </div>
        )}

        {/* Stock Badge */}
        {product.stock === 0 && (
          <div 
            style={{ 
              position: 'absolute', 
              top: inCart ? '40px' : '10px', 
              left: '10px',
              zIndex: 2,
              padding: '6px 12px',
              fontSize: '0.75rem',
              fontWeight: '600',
              background: '#DC143C',
              color: '#FFFFFF',
              borderRadius: '20px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
          >
            Out of Stock
          </div>
        )}

        {/* 360 Degree Badge */}
        <Product360Badge 
          show={has360View(product)}
          position="top-left"
          size="small"
          animated={true}
        />

        {/* Wishlist Button */}
        {showActions && (
          <button
            onClick={handleWishlistToggle}
            className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              width: '40px',
              height: '40px',
              padding: 0,
              borderRadius: '50%',
              border: '2px solid',
              borderColor: isWishlisted ? '#DC143C' : '#000000',
              background: isWishlisted ? '#DC143C' : '#FFFFFF',
              color: isWishlisted ? '#FFFFFF' : '#000000',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              zIndex: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)'
            }}
            title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            onMouseEnter={(e) => {
              if (isWishlisted) {
                e.target.style.background = '#B91C36';
                e.target.style.borderColor = '#B91C36';
              } else {
                e.target.style.background = '#000000';
                e.target.style.color = '#FFFFFF';
                e.target.style.transform = 'scale(1.1)';
              }
            }}
            onMouseLeave={(e) => {
              if (isWishlisted) {
                e.target.style.background = '#DC143C';
                e.target.style.borderColor = '#DC143C';
              } else {
                e.target.style.background = '#FFFFFF';
                e.target.style.color = '#000000';
                e.target.style.borderColor = '#000000';
                e.target.style.transform = 'scale(1)';
              }
            }}
          >
            <FiHeart 
              size={18}
              fill={isWishlisted ? 'currentColor' : 'none'}
              style={{
                transition: 'all 0.2s ease'
              }}
            />
          </button>
        )}
      </div>

      {/* Product Info */}
      <div 
        className="product-info" 
        style={{ 
          padding: '1rem',
          background: '#FFFFFF',
          borderRadius: '0 0 8px 8px',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          flex: '1',
          minHeight: '200px'
        }}
      >
        <Link 
          to={`/product/${product._id}`} 
          style={{ 
            textDecoration: 'none', 
            color: 'inherit' 
          }}
        >
          <h3 
            className="product-title"
            style={{
              fontSize: '1.1rem',
              fontWeight: '600',
              marginBottom: '0.75rem',
              lineHeight: '1.4',
              color: '#000000',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.color = '#D4AF37';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = '#000000';
            }}
          >
            {product.name}
          </h3>
        </Link>

        <div 
          className="product-price"
          style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            background: 'linear-gradient(135deg, #D4AF37, #FFD700)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '0.75rem'
          }}
        >
          {formatPrice(product.price)}
        </div>

        {/* Rating */}
        {product.rating && (
          <div 
            className="product-rating"
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '1rem'
            }}
          >
            <div style={{ display: 'flex', color: '#D4AF37', marginRight: '0.5rem' }}>
              {renderStars(product.rating)}
            </div>
            <span style={{ 
              fontSize: '0.875rem', 
              color: '#737373'
            }}>
              ({product.numreviews || 0} reviews)
            </span>
          </div>
        )}

        {/* Category */}
        <div style={{ marginBottom: '1rem' }}>
          <span 
            style={{ 
              display: 'inline-block',
              padding: '6px 12px',
              fontSize: '0.75rem',
              fontWeight: '600',
              background: 'linear-gradient(135deg, #D4AF37, #FFD700)',
              color: '#000000',
              borderRadius: '20px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
          >
            {product.category}
          </span>
        </div>

        {/* Action Buttons */}
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {/* Add to Cart Button */}
          {showActions && (
            <>
          <button
            onClick={handleAddToCart}
            disabled={!product.stock}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '0.875rem 1rem',
              borderRadius: '8px',
              border: 'none',
              background: product.stock 
                ? (inCart ? '#10B981' : '#007bff')
                : '#6c757d',
              color: '#ffffff',
              cursor: product.stock ? 'pointer' : 'not-allowed',
              transition: 'all 0.3s ease',
              opacity: product.stock ? 1 : 0.6,
              fontWeight: '600',
              fontSize: '0.9rem',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
              transform: 'translateY(0)',
            }}
            title={inCart ? `Already in cart (${cartQuantity})` : 'Add to cart'}
            onMouseEnter={(e) => {
              if (product.stock) {
                e.target.style.background = inCart ? '#059669' : '#0056b3';
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
              }
            }}
            onMouseLeave={(e) => {
              if (product.stock) {
                e.target.style.background = inCart ? '#10B981' : '#007bff';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
              }
            }}
          >
            <FiShoppingCart size={18} />
            {product.stock 
              ? (inCart ? `In Cart (${cartQuantity})` : 'Add to Cart')
              : 'Out of Stock'
            }
          </button>

          {/* Compare Button */}
          <button
            onClick={handleAddToCompare}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '0.875rem 1rem',
              borderRadius: '8px',
              border: isInCompare(product._id) ? '2px solid #dc3545' : '2px solid #6c757d',
              background: isInCompare(product._id) ? '#dc3545' : 'transparent',
              color: isInCompare(product._id) ? 'white' : '#495057',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontWeight: '600',
              fontSize: '0.9rem',
              transform: 'translateY(0)',
            }}
            title={
              isInCompare(product._id) 
                ? "Click to remove from compare list" 
                : compareList.length === 0 
                  ? "Add to compare - Start comparing products from the same category for best results"
                  : hasProductsFromSameCategory
                    ? `Add to compare with other ${product.category} products`
                    : hasMixedCategories
                      ? `Add to compare (Note: Best to compare products from same category)`
                      : "Add to compare"
            }
            onMouseEnter={(e) => {
              if (isInCompare(product._id)) {
                e.target.style.background = '#c82333';
              } else {
                e.target.style.background = '#6c757d';
                e.target.style.color = '#ffffff';
              }
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
            }}
            onMouseLeave={(e) => {
              if (isInCompare(product._id)) {
                e.target.style.background = '#dc3545';
                e.target.style.color = 'white';
              } else {
                e.target.style.background = 'transparent';
                e.target.style.color = '#495057';
              }
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            <FiBarChart2 size={18} />
            {isInCompare(product._id) ? 'Remove' : 'Compare'}
          </button>
          </>
        )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;