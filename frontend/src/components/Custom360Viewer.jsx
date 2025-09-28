import React, { useState, useEffect, useRef, useMemo } from 'react';
import { FiPlay, FiPause, FiRotateCw } from 'react-icons/fi';
import { getImageUrl } from '../utils/image360Utils';

const Custom360Viewer = ({ 
  images, 
  autoPlay = false, 
  autoplaySpeed = 120,
  controls = true,
  width = "100%",
  height = "400px" 
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isLoading, setIsLoading] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  
  const containerRef = useRef(null);
  const intervalRef = useRef(null);

  // Process images to ensure correct URLs
  const processedImages = useMemo(() => {
    if (!images || images.length === 0) return [];
    return images.map(img => {
      if (typeof img === 'string') {
        return getImageUrl(img);
      }
      return img;
    });
  }, [images]);

  // Preload images
  useEffect(() => {
    if (!processedImages.length) {
      setIsLoading(false);
      return;
    }
    
    const preloadImages = async () => {
      const promises = processedImages.map((src) => {
        return new Promise((resolve) => {
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = () => resolve(); // Continue even if image fails
          img.src = src;
        });
      });

      await Promise.all(promises);
      setIsLoading(false);
    };

    preloadImages();
  }, [processedImages]);

  // Auto-rotation effect
  useEffect(() => {
    if (isPlaying && !isLoading) {
      intervalRef.current = setInterval(() => {
        setCurrentImageIndex(prevIndex => 
          (prevIndex + 1) % processedImages.length
        );
      }, autoplaySpeed);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isPlaying, autoplaySpeed, processedImages.length, isLoading]);

  const handleMouseDown = (e) => {
    if (isLoading) return;
    setIsDragging(true);
    setDragStartX(e.clientX);
    setIsPlaying(false); // Stop auto-play when dragging
  };

  const handleMouseMove = (e) => {
    if (!isDragging || isLoading) return;
    
    const deltaX = e.clientX - dragStartX;
    const sensitivity = 3; // Adjust sensitivity
    const steps = Math.floor(Math.abs(deltaX) / sensitivity);
    
    if (steps > 0) {
      const direction = deltaX > 0 ? 1 : -1;
      const newIndex = (currentImageIndex + (direction * steps)) % processedImages.length;
      setCurrentImageIndex(newIndex < 0 ? processedImages.length + newIndex : newIndex);
      setDragStartX(e.clientX);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    if (isLoading) return;
    setIsDragging(true);
    setDragStartX(e.touches[0].clientX);
    setIsPlaying(false);
  };

  const handleTouchMove = (e) => {
    if (!isDragging || isLoading) return;
    
    const deltaX = e.touches[0].clientX - dragStartX;
    const sensitivity = 3;
    const steps = Math.floor(Math.abs(deltaX) / sensitivity);
    
    if (steps > 0) {
      const direction = deltaX > 0 ? 1 : -1;
      const newIndex = (currentImageIndex + (direction * steps)) % processedImages.length;
      setCurrentImageIndex(newIndex < 0 ? processedImages.length + newIndex : newIndex);
      setDragStartX(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const currentImageSrc = processedImages[currentImageIndex];

  // Early return if no images
  if (!images || images.length === 0) {
    return (
      <div style={{
        width,
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f8f9fa',
        borderRadius: '12px',
        border: '2px solid #e9ecef',
        color: '#666'
      }}>
        No 360° images available
      </div>
    );
  }

  return (
    <div 
      className="custom-360-container"
      style={{
        width,
        height,
        position: 'relative',
        background: '#f8f9fa',
        borderRadius: '12px',
        overflow: 'hidden',
        border: '2px solid #e9ecef',
        cursor: isDragging ? 'grabbing' : 'grab'
      }}
    >
      {/* Loading Indicator */}
      {isLoading && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 10,
          background: 'rgba(255, 255, 255, 0.9)',
          padding: '20px',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #007bff',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 10px'
          }}></div>
          <p style={{ margin: 0, color: '#666' }}>Loading 360° view...</p>
        </div>
      )}

      {/* 360° Image */}
      <img
        ref={containerRef}
        src={currentImageSrc}
        alt={`360° view ${currentImageIndex + 1}`}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          userSelect: 'none',
          opacity: isLoading ? 0 : 1,
          transition: 'opacity 0.3s ease'
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        draggable={false}
      />

      {/* Controls */}
      {controls && !isLoading && (
        <div style={{
          position: 'absolute',
          bottom: '15px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '10px',
          background: 'rgba(0, 0, 0, 0.7)',
          padding: '10px',
          borderRadius: '25px',
          backdropFilter: 'blur(10px)'
        }}>
          <button
            onClick={togglePlayPause}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'white',
              fontSize: '18px',
              cursor: 'pointer',
              padding: '5px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '35px',
              height: '35px'
            }}
            title={isPlaying ? 'Pause rotation' : 'Start rotation'}
          >
            {isPlaying ? <FiPause /> : <FiPlay />}
          </button>
          
          <button
            onClick={() => setCurrentImageIndex((prev) => (prev + 1) % processedImages.length)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'white',
              fontSize: '18px',
              cursor: 'pointer',
              padding: '5px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '35px',
              height: '35px'
            }}
            title="Rotate manually"
          >
            <FiRotateCw />
          </button>
        </div>
      )}

      {/* Progress Indicator */}
      {!isLoading && (
        <div style={{
          position: 'absolute',
          top: '15px',
          right: '15px',
          background: 'rgba(0, 0, 0, 0.7)',
          color: 'white',
          padding: '5px 10px',
          borderRadius: '15px',
          fontSize: '12px',
          backdropFilter: 'blur(10px)'
        }}>
          {currentImageIndex + 1} / {processedImages.length}
        </div>
      )}

      {/* CSS Animation for loading spinner */}
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Custom360Viewer;