import React from 'react';
import { Link } from 'react-router-dom';
import { FiX, FiBarChart2, FiEye } from 'react-icons/fi';
import { useCompare } from '../context/CompareContext';

const CompareWidget = () => {
  const { compareList, removeFromCompare, clearCompare } = useCompare();

  if (compareList.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
        border: '1px solid var(--gray-200)',
        zIndex: 1000,
        maxWidth: '320px',
        animation: 'slideUp 0.3s ease-out'
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '1rem',
          borderBottom: '1px solid var(--gray-200)',
          backgroundColor: 'var(--primary)',
          color: 'white',
          borderRadius: '12px 12px 0 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FiBarChart2 size={18} />
          <span style={{ fontWeight: '600' }}>Compare ({compareList.length}/4)</span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={clearCompare}
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              border: 'none',
              color: 'white',
              borderRadius: '4px',
              padding: '4px 8px',
              cursor: 'pointer',
              fontSize: '0.75rem'
            }}
            title="Clear all"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Product List */}
      <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
        {compareList.map((product, index) => (
          <div
            key={product._id}
            style={{
              padding: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              borderBottom: index < compareList.length - 1 ? '1px solid var(--gray-100)' : 'none'
            }}
          >
            <img
              src={product.image?.startsWith('http') 
                ? product.image 
                : `http://localhost:5000/uploads/${product.image?.replace('uploads/', '')}`
              }
              alt={product.name}
              style={{
                width: '40px',
                height: '40px',
                objectFit: 'cover',
                borderRadius: '6px',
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
            <div style={{ flex: 1, minWidth: 0 }}>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}
              >
                {product.name}
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.75rem',
                  color: 'var(--gray-600)',
                  textTransform: 'capitalize'
                }}
              >
                {product.category} • ${product.price}
              </p>
            </div>
            <button
              onClick={() => removeFromCompare(product._id)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--gray-400)',
                cursor: 'pointer',
                padding: '4px',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'var(--gray-100)';
                e.target.style.color = 'var(--danger)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = 'var(--gray-400)';
              }}
              title="Remove from compare"
            >
              <FiX size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div style={{ padding: '1rem', backgroundColor: 'var(--gray-50)', borderRadius: '0 0 12px 12px' }}>
        <Link
          to="/compare"
          style={{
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
            e.target.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'var(--primary)';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          <FiEye size={16} />
          Compare Now
        </Link>
        
        {/* Category Mix Warning */}
        {(() => {
          const categories = [...new Set(compareList.map(p => p.category))];
          return categories.length > 1 ? (
            <div
              style={{
                marginTop: '0.5rem',
                padding: '0.5rem',
                backgroundColor: '#fff3cd',
                border: '1px solid #ffeaa7',
                borderRadius: '6px',
                fontSize: '0.75rem',
                color: '#856404',
                textAlign: 'center'
              }}
            >
              💡 Mix of {categories.length} categories. Filter by category for better comparison.
            </div>
          ) : null;
        })()}
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default CompareWidget;