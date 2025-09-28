import React, { useState, useEffect } from 'react';
import { FiPlay, FiPause, FiRotateCw, FiChevronLeft, FiChevronRight, FiMaximize2, FiMinimize2 } from 'react-icons/fi';

const Simple360Viewer = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 80); // Faster, smoother rotation
    }
    return () => clearInterval(interval);
  }, [isPlaying, images.length]);

  // Hide controls after 3 seconds of no interaction
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isDragging && !isPlaying) {
        setShowControls(false);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [currentIndex, isDragging, isPlaying]);

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    images.forEach((imagePath) => {
      const img = new Image();
      img.onload = () => {
        loadedCount++;
        if (loadedCount === images.length) {
          setIsLoading(false);
        }
      };
      img.src = `http://localhost:5000/uploads/${imagePath}`;
    });
  }, [images]);

  // Enhanced mouse drag with better sensitivity
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart(e.clientX);
    setIsPlaying(false);
    setShowControls(true);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - dragStart;
    const sensitivity = 3; // More responsive
    
    if (Math.abs(deltaX) > sensitivity) {
      const direction = deltaX > 0 ? 1 : -1;
      setCurrentIndex((prev) => {
        const newIndex = prev + direction;
        return newIndex < 0 ? images.length - 1 : newIndex % images.length;
      });
      setDragStart(e.clientX);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch support for mobile
  const handleTouchStart = (e) => {
    setIsDragging(true);
    setDragStart(e.touches[0].clientX);
    setIsPlaying(false);
    setShowControls(true);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    
    const deltaX = e.touches[0].clientX - dragStart;
    const sensitivity = 3;
    
    if (Math.abs(deltaX) > sensitivity) {
      const direction = deltaX > 0 ? 1 : -1;
      setCurrentIndex((prev) => {
        const newIndex = prev + direction;
        return newIndex < 0 ? images.length - 1 : newIndex % images.length;
      });
      setDragStart(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Navigation functions
  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setShowControls(true);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => prev === 0 ? images.length - 1 : prev - 1);
    setShowControls(true);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    setShowControls(true);
  };

  const getImageUrl = (imagePath) => {
    return `http://localhost:5000/uploads/${imagePath}`;
  };

  return (
    <div 
      style={{ 
        position: isFullscreen ? 'fixed' : 'relative', 
        top: isFullscreen ? '0' : 'auto',
        left: isFullscreen ? '0' : 'auto',
        width: isFullscreen ? '100vw' : '100%', 
        height: isFullscreen ? '100vh' : '450px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: isFullscreen ? '0' : '12px',
        overflow: 'hidden',
        cursor: isDragging ? 'grabbing' : 'grab',
        zIndex: isFullscreen ? 9999 : 1,
        boxShadow: isFullscreen ? 'none' : '0 10px 30px rgba(0,0,0,0.2)',
        transition: 'all 0.3s ease'
      }}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => !isDragging && !isPlaying && setTimeout(() => setShowControls(false), 2000)}
    >
      {/* Loading Overlay */}
      {isLoading && (
        <div style={{
          position: 'absolute',
          top: '0',
          left: '0',
          width: '100%',
          height: '100%',
          background: 'rgba(255, 255, 255, 0.9)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10
        }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #667eea',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            marginBottom: '15px'
          }}></div>
          <p style={{ color: '#667eea', fontSize: '16px', fontWeight: '500' }}>
            Loading 360° View...
          </p>
        </div>
      )}

      {/* Main Image */}
      <img
        src={getImageUrl(images[currentIndex])}
        alt={`360° view ${currentIndex + 1}`}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          userSelect: 'none',
          transition: 'opacity 0.1s ease',
          opacity: isLoading ? 0 : 1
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

      {/* Left Arrow */}
      {showControls && !isLoading && (
        <button
          onClick={goToPrevious}
          style={{
            position: 'absolute',
            left: '20px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'rgba(0, 0, 0, 0.7)',
            border: 'none',
            color: 'white',
            fontSize: '24px',
            cursor: 'pointer',
            padding: '15px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '50px',
            height: '50px',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(10px)'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(0, 0, 0, 0.9)';
            e.target.style.transform = 'translateY(-50%) scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(0, 0, 0, 0.7)';
            e.target.style.transform = 'translateY(-50%) scale(1)';
          }}
          title="Previous angle"
        >
          <FiChevronLeft />
        </button>
      )}

      {/* Right Arrow */}
      {showControls && !isLoading && (
        <button
          onClick={goToNext}
          style={{
            position: 'absolute',
            right: '20px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'rgba(0, 0, 0, 0.7)',
            border: 'none',
            color: 'white',
            fontSize: '24px',
            cursor: 'pointer',
            padding: '15px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '50px',
            height: '50px',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(10px)'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(0, 0, 0, 0.9)';
            e.target.style.transform = 'translateY(-50%) scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(0, 0, 0, 0.7)';
            e.target.style.transform = 'translateY(-50%) scale(1)';
          }}
          title="Next angle"
        >
          <FiChevronRight />
        </button>
      )}

      {/* 360° Badge */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        background: 'linear-gradient(45deg, #667eea, #764ba2)',
        color: 'white',
        padding: '10px 15px',
        borderRadius: '25px',
        fontSize: '14px',
        fontWeight: 'bold',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <FiRotateCw style={{ animation: isPlaying ? 'spin 1s linear infinite' : 'none' }} />
        360° View
      </div>

      {/* Control Panel */}
      {showControls && !isLoading && (
        <div style={{
          position: 'absolute',
          bottom: '25px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '15px',
          background: 'rgba(0, 0, 0, 0.8)',
          padding: '15px 20px',
          borderRadius: '30px',
          backdropFilter: 'blur(15px)',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            style={{
              background: isPlaying ? 'linear-gradient(45deg, #667eea, #764ba2)' : 'transparent',
              border: 'none',
              color: 'white',
              fontSize: '20px',
              cursor: 'pointer',
              padding: '10px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '45px',
              height: '45px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (!isPlaying) e.target.style.background = 'rgba(255, 255, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
              if (!isPlaying) e.target.style.background = 'transparent';
            }}
            title={isPlaying ? 'Pause auto-rotation' : 'Start auto-rotation'}
          >
            {isPlaying ? <FiPause /> : <FiPlay />}
          </button>
          
          <button
            onClick={toggleFullscreen}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'white',
              fontSize: '20px',
              cursor: 'pointer',
              padding: '10px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '45px',
              height: '45px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
            onMouseLeave={(e) => e.target.style.background = 'transparent'}
            title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {isFullscreen ? <FiMinimize2 /> : <FiMaximize2 />}
          </button>
        </div>
      )}

      {/* Progress Bar */}
      <div style={{
        position: 'absolute',
        bottom: '0',
        left: '0',
        width: '100%',
        height: '4px',
        background: 'rgba(255, 255, 255, 0.2)'
      }}>
        <div style={{
          width: `${((currentIndex + 1) / images.length) * 100}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #667eea, #764ba2)',
          transition: 'width 0.1s ease'
        }}></div>
      </div>

      {/* Progress Counter */}
      {showControls && !isLoading && (
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          background: 'rgba(0, 0, 0, 0.8)',
          color: 'white',
          padding: '8px 15px',
          borderRadius: '20px',
          fontSize: '14px',
          fontWeight: '500',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          {currentIndex + 1} / {images.length}
        </div>
      )}

      {/* Instructions */}
      {showControls && !isLoading && !isDragging && (
        <div style={{
          position: 'absolute',
          bottom: '100px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(0, 0, 0, 0.6)',
          color: 'white',
          padding: '8px 15px',
          borderRadius: '15px',
          fontSize: '12px',
          opacity: 0.8,
          backdropFilter: 'blur(5px)',
          animation: 'fadeInOut 4s ease-in-out infinite'
        }}>
          🖱️ Drag to rotate • ⌨️ Use arrows • 🎮 Auto-play available
        </div>
      )}

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes fadeInOut {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Simple360Viewer;