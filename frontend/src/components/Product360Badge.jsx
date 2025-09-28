import React from 'react';
import { FiRotateCw, FiEye } from 'react-icons/fi';

const Product360Badge = ({ 
  show = true, 
  position = 'top-right',
  size = 'small',
  onClick = null,
  animated = true 
}) => {
  if (!show) return null;

  const getPositionStyles = () => {
    const positions = {
      'top-left': { top: '10px', left: '10px' },
      'top-right': { top: '10px', right: '10px' },
      'bottom-left': { bottom: '10px', left: '10px' },
      'bottom-right': { bottom: '10px', right: '10px' }
    };
    return positions[position] || positions['top-right'];
  };

  const getSizeStyles = () => {
    const sizes = {
      small: {
        padding: '4px 8px',
        fontSize: '0.7rem',
        iconSize: 12
      },
      medium: {
        padding: '6px 12px',
        fontSize: '0.75rem',
        iconSize: 14
      },
      large: {
        padding: '8px 16px',
        fontSize: '0.85rem',
        iconSize: 16
      }
    };
    return sizes[size] || sizes.small;
  };

  const positionStyles = getPositionStyles();
  const sizeStyles = getSizeStyles();

  return (
    <div
      onClick={onClick}
      style={{
        position: 'absolute',
        ...positionStyles,
        background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
        color: 'white',
        padding: sizeStyles.padding,
        borderRadius: '20px',
        fontSize: sizeStyles.fontSize,
        fontWeight: '600',
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        boxShadow: '0 2px 8px rgba(255, 107, 107, 0.4)',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.3s ease',
        animation: animated ? 'pulse360 2s infinite' : 'none'
      }}
      onMouseEnter={(e) => {
        if (onClick) {
          e.target.style.transform = 'scale(1.05)';
          e.target.style.boxShadow = '0 4px 12px rgba(255, 107, 107, 0.6)';
        }
      }}
      onMouseLeave={(e) => {
        if (onClick) {
          e.target.style.transform = 'scale(1)';
          e.target.style.boxShadow = '0 2px 8px rgba(255, 107, 107, 0.4)';
        }
      }}
      title={onClick ? 'Click to view 360° rotation' : '360° view available'}
    >
      <FiRotateCw 
        size={sizeStyles.iconSize} 
        style={{
          animation: animated ? 'rotate360 3s linear infinite' : 'none'
        }}
      />
      360°
      {onClick && <FiEye size={sizeStyles.iconSize} />}

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes pulse360 {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.02);
          }
        }
        
        @keyframes rotate360 {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default Product360Badge;