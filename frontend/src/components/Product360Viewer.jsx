import React from "react";import React from "react";import React from "react";

import Custom360Viewer from './Custom360Viewer';

import Custom360Viewer from './Custom360Viewer';import Custom360Viewer from './Custom360Viewer';

const Product360Viewer = ({ 

  images, 

  autoPlay = false, 

  autoplaySpeed = 120,const Product360Viewer = ({ const Product360Viewer = ({ 

  controls = true,

  width = "100%",  images,   images, 

  height = "400px" 

}) => {  autoPlay = false,   autoPlay = false, 

  return (

    <Custom360Viewer  autoplaySpeed = 120,  autoplaySpeed = 120,

      images={images}

      autoPlay={autoPlay}  controls = true,  controls = true,

      autoplaySpeed={autoplaySpeed}

      controls={controls}  width = "100%",  width = "100%",

      width={width}

      height={height}  height = "400px"   height = "400px" 

    />

  );}) => {}) => {

};

  return (

export default Product360Viewer;
    <Custom360Viewer  return (

      images={images}    <Custom360Viewer

      autoPlay={autoPlay}      images={images}

      autoplaySpeed={autoplaySpeed}      autoPlay={autoPlay}

      controls={controls}      autoplaySpeed={autoplaySpeed}

      width={width}      controls={controls}

      height={height}      width={width}

    />      height={height}

  );    />

};      {/* Loading Indicator */}

      {isLoading && (

export default Product360Viewer;        <div 
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 2,
            background: 'rgba(255, 255, 255, 0.9)',
            padding: '1rem',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <div 
            style={{
              width: '20px',
              height: '20px',
              border: '2px solid #007bff',
              borderTop: '2px solid transparent',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}
          />
          Loading 360° View...
        </div>
      )}

      {/* 360 Degree Badge */}
      <div
        style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          background: 'linear-gradient(135deg, #007bff, #0056b3)',
          color: 'white',
          padding: '6px 12px',
          borderRadius: '20px',
          fontSize: '0.75rem',
          fontWeight: '600',
          zIndex: 3,
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          boxShadow: '0 2px 8px rgba(0, 123, 255, 0.3)'
        }}
      >
        <FiRotateCw size={12} />
        360° View
      </div>

      {/* React 360 Viewer */}
      <React360Viewer
        amount={processedImages.length}
        imagePath=""
        fileName="{index}.jpg"
        images={processedImages}
        autoplay={isPlaying}
        autoplaySpeed={autoplaySpeed}
        spinReverse={false}
        onImageLoad={handleImageLoad}
        style={{
          width: '100%',
          height: '100%'
        }}
      />

      {/* Controls */}
      {controls && (
        <div
          style={{
            position: 'absolute',
            bottom: '15px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '8px',
            zIndex: 3
          }}
        >
          <button
            onClick={handlePlayPause}
            style={{
              background: 'rgba(0, 0, 0, 0.7)',
              color: 'white',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(0, 0, 0, 0.9)';
              e.target.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(0, 0, 0, 0.7)';
              e.target.style.transform = 'scale(1)';
            }}
            title={isPlaying ? 'Pause rotation' : 'Start rotation'}
          >
            {isPlaying ? <FiPause size={16} /> : <FiPlay size={16} />}
          </button>
        </div>
      )}

      {/* Instructions */}
      <div
        style={{
          position: 'absolute',
          bottom: '15px',
          right: '15px',
          background: 'rgba(0, 0, 0, 0.7)',
          color: 'white',
          padding: '6px 10px',
          borderRadius: '15px',
          fontSize: '0.7rem',
          zIndex: 3,
          opacity: 0.8
        }}
      >
        Drag to rotate
      </div>

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </Custom360Viewer>
  );
};

export default Product360Viewer;
