import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiX, FiEye, FiArrowRight } from 'react-icons/fi';
import { useCompare } from '../context/CompareContext';
import { formatPrice } from '../utils/helpers';

const CompareToast = () => {
  const { compareList, removeFromCompare } = useCompare();
  const [isVisible, setIsVisible] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (compareList.length >= 2) {
      setIsVisible(true);
      setJustAdded(true);
      
      // Auto-hide the "just added" state after 3 seconds
      const timer = setTimeout(() => {
        setJustAdded(false);
      }, 3000);
      
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
      setJustAdded(false);
    }
  }, [compareList.length]);

  if (!isVisible || compareList.length < 2) return null;

  const getRandomProducts = () => {
    // Show first 2 products for quick comparison preview
    return compareList.slice(0, 2);
  };

  const products = getRandomProducts();
  const hasMoreProducts = compareList.length > 2;

  return (
    <div
      style={{
        position: 'fixed',
        top: '80px',
        right: '20px',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
        border: '2px solid var(--primary)',
        zIndex: 999,
        maxWidth: '380px',
        animation: justAdded ? 'bounceIn 0.6s ease-out' : 'none',
        transform: justAdded ? 'scale(1.02)' : 'scale(1)',
        transition: 'transform 0.3s ease'
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '1rem',
          borderBottom: '1px solid var(--gray-200)',
          backgroundColor: 'var(--primary)',
          color: 'white',
          borderRadius: '10px 10px 0 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div>
          <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>
            {justAdded ? '🎉 Ready to Compare!' : '📊 Quick Compare'}
          </div>
          <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>
            {compareList.length} products • {hasMoreProducts ? 'Showing first 2' : 'All products'}
          </div>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          style={{
            background: 'rgba(255, 255, 255, 0.2)',
            border: 'none',
            color: 'white',
            borderRadius: '50%',
            width: '24px',
            height: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
          title="Close"
        >
          <FiX size={14} />
        </button>
      </div>

      {/* Quick Comparison */}
      <div style={{ padding: '1rem' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          {products.map((product, index) => (
            <div key={product._id} style={{ flex: 1, textAlign: 'center' }}>
              <img
                src={product.image?.startsWith('http') 
                  ? product.image 
                  : `http://localhost:5000/uploads/${product.image?.replace('uploads/', '')}`
                }
                alt={product.name}
                style={{
                  width: '60px',
                  height: '60px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                  marginBottom: '0.5rem',
                  backgroundColor: 'var(--gray-100)'
                }}
                onError={(e) => {
                  e.target.style.backgroundColor = '#f0f0f0';
                  e.target.style.display = 'flex';
                  e.target.style.alignItems = 'center';
                  e.target.style.justifyContent = 'center';
                  e.target.innerHTML = '📦';
                }}
              />
              <div style={{ fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                {product.name.length > 20 ? product.name.substring(0, 20) + '...' : product.name}
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--primary)', fontWeight: '700' }}>
                {formatPrice(product.price)}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--gray-600)', textTransform: 'capitalize' }}>
                {product.category}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Stats */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0.75rem',
            backgroundColor: 'var(--gray-50)',
            borderRadius: '8px',
            marginBottom: '1rem',
            fontSize: '0.75rem'
          }}
        >
          <div>
            <strong>Price Range:</strong> {formatPrice(Math.min(...products.map(p => p.price)))} - {formatPrice(Math.max(...products.map(p => p.price)))}
          </div>
          <div>
            <strong>Categories:</strong> {[...new Set(products.map(p => p.category))].length}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Link
            to="/compare"
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '0.75rem',
              backgroundColor: 'var(--primary)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              fontSize: '0.875rem',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'var(--primary-dark)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'var(--primary)';
            }}
            onClick={() => setIsVisible(false)}
          >
            <FiEye size={16} />
            Full Compare
            <FiArrowRight size={14} />
          </Link>
        </div>

        {hasMoreProducts && (
          <div
            style={{
              textAlign: 'center',
              marginTop: '0.5rem',
              fontSize: '0.75rem',
              color: 'var(--gray-600)'
            }}
          >
            +{compareList.length - 2} more products in comparison
          </div>
        )}

        {/* OK Button */}
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <button
            onClick={() => setIsVisible(false)}
            style={{
              padding: '8px 20px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '0.85rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'background-color 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#0056b3';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#007bff';
            }}
          >
            OK
          </button>
        </div>
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes bounceIn {
          0% {
            transform: scale(0.3) translateY(-50px);
            opacity: 0;
          }
          50% {
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.95);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default CompareToast;