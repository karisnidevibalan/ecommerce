import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FiX, FiShoppingCart, FiStar, FiArrowLeft, FiTrash2, FiAlertCircle } from 'react-icons/fi';
import { useCompare } from '../context/CompareContext';
import { useCart } from '../context/cartContext';
import { formatPrice } from '../utils/helpers';

const ComparePage = () => {
  const { compareList, removeFromCompare, clearCompare } = useCompare();
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Group products by category
  const categorizedProducts = useMemo(() => {
    const categories = {};
    compareList.forEach(product => {
      if (!categories[product.category]) {
        categories[product.category] = [];
      }
      categories[product.category].push(product);
    });
    return categories;
  }, [compareList]);

  // Get filtered products based on selected category
  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') {
      return compareList;
    }
    return categorizedProducts[selectedCategory] || [];
  }, [compareList, categorizedProducts, selectedCategory]);

  // Get category with most products for recommendation
  const recommendedCategory = useMemo(() => {
    const categoryCounts = Object.keys(categorizedProducts).map(category => ({
      category,
      count: categorizedProducts[category].length
    }));
    return categoryCounts.sort((a, b) => b.count - a.count)[0]?.category;
  }, [categorizedProducts]);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleRemoveFromCompare = (productId) => {
    removeFromCompare(productId);
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all products from comparison?')) {
      clearCompare();
    }
  };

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

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith('http')) return imagePath;
    const cleanPath = imagePath.startsWith('uploads/') ? imagePath.substring(8) : imagePath;
    return `http://localhost:5000/uploads/${cleanPath}`;
  };

  const createFallbackImage = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 200;
    canvas.height = 200;
    const ctx = canvas.getContext('2d');
    
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, 200, 200);
    ctx.fillStyle = '#666';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('No Image', 100, 100);
    
    return canvas.toDataURL();
  };

  // Get detailed specs based on category
  const getProductSpecs = (product) => {
    const baseSpecs = {
      price: product.price,
      rating: product.rating || 0,
      reviews: product.numReviews || 0,
      stock: product.stock,
      availability: product.inStock ? 'In Stock' : 'Out of Stock'
    };

    // Category-specific specs
    switch (product.category) {
      case 'electronics':
        return {
          ...baseSpecs,
          brand: extractBrand(product.name),
          warranty: '1 Year',
          connectivity: 'Wireless/USB',
          compatibility: 'Universal',
          quality: getQualityRating(product.price, 'electronics')
        };
      case 'clothing':
        return {
          ...baseSpecs,
          material: 'Cotton Blend',
          sizes: 'S, M, L, XL',
          colors: 'Multiple',
          careInstructions: 'Machine Wash',
          quality: getQualityRating(product.price, 'clothing')
        };
      case 'books':
        return {
          ...baseSpecs,
          pages: '200-400',
          language: 'English',
          publisher: 'Tech Publishers',
          format: 'Paperback/Digital',
          quality: getQualityRating(product.price, 'books')
        };
      case 'home':
        return {
          ...baseSpecs,
          material: 'High Quality',
          dimensions: 'Standard',
          weight: 'Medium',
          assembly: 'No Assembly Required',
          quality: getQualityRating(product.price, 'home')
        };
      case 'sports':
        return {
          ...baseSpecs,
          material: 'Leather/Synthetic',
          size: 'Official Size',
          weight: 'Standard',
          durability: 'High',
          quality: getQualityRating(product.price, 'sports')
        };
      default:
        return baseSpecs;
    }
  };

  const extractBrand = (name) => {
    const brands = ['iPhone', 'Samsung', 'Gaming', 'Wireless', 'Professional'];
    return brands.find(brand => name.includes(brand)) || 'Generic';
  };

  const getQualityRating = (price, category) => {
    const ranges = {
      electronics: { low: 50, medium: 200, high: 500 },
      clothing: { low: 20, medium: 60, high: 120 },
      books: { low: 15, medium: 35, high: 60 },
      home: { low: 30, medium: 100, high: 200 },
      sports: { low: 15, medium: 40, high: 80 }
    };
    
    const range = ranges[category] || ranges.electronics;
    if (price <= range.low) return 'Good';
    if (price <= range.medium) return 'Very Good';
    if (price <= range.high) return 'Excellent';
    return 'Premium';
  };

  if (compareList.length === 0) {
    return (
      <div className="container" style={{ padding: '2rem 0' }}>
        <div style={{ marginBottom: '2rem' }}>
          <Link to="/products" className="btn btn-secondary">
            <FiArrowLeft />
            Back to Products
          </Link>
        </div>
        
        <div className="text-center" style={{ padding: '4rem 0' }}>
          <div style={{ fontSize: '4rem', color: 'var(--gray-400)', marginBottom: '2rem' }}>
            📊
          </div>
          <h2 style={{ marginBottom: '1rem' }}>No Products to Compare</h2>
          <p style={{ color: 'var(--gray-600)', marginBottom: '2rem' }}>
            Add products to your compare list to see detailed comparisons.
          </p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <Link to="/products" className="btn btn-secondary" style={{ marginBottom: '1rem' }}>
            <FiArrowLeft />
            Back to Products
          </Link>
          <h1>Compare Products ({compareList.length})</h1>
        </div>
        
        {compareList.length > 0 && (
          <button
            onClick={handleClearAll}
            className="btn btn-danger"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <FiTrash2 />
            Clear All
          </button>
        )}
      </div>

      {/* Category Filter */}
      {compareList.length > 0 && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div className="card-body">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h4 style={{ marginBottom: '0.5rem' }}>Filter by Category</h4>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`btn ${selectedCategory === 'all' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                  >
                    All ({compareList.length})
                  </button>
                  {Object.keys(categorizedProducts).map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`btn ${selectedCategory === category ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                      style={{ textTransform: 'capitalize' }}
                    >
                      {category} ({categorizedProducts[category].length})
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Mixed Category Warning */}
              {Object.keys(categorizedProducts).length > 1 && (
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem', 
                  padding: '0.75rem', 
                  backgroundColor: '#fff3cd', 
                  border: '1px solid #ffeaa7',
                  borderRadius: '6px',
                  color: '#856404'
                }}>
                  <FiAlertCircle />
                  <span style={{ fontSize: '0.875rem' }}>
                    Comparing different categories. For best results, compare products from the same category.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Comparison Table */}
      <div className="card">
        <div className="card-body" style={{ padding: 0, overflowX: 'auto' }}>
          <table style={{ width: '100%', minWidth: '800px', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--gray-200)' }}>
                <td style={{ padding: '1rem', fontWeight: '600', width: '200px' }}>
                  Product
                </td>
                {filteredProducts.map((product) => (
                  <td key={product._id} style={{ padding: '1rem', textAlign: 'center', position: 'relative' }}>
                    <button
                      onClick={() => handleRemoveFromCompare(product._id)}
                      style={{
                        position: 'absolute',
                        top: '0.5rem',
                        right: '0.5rem',
                        background: 'var(--danger)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '30px',
                        height: '30px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        fontSize: '0.75rem'
                      }}
                      title="Remove from comparison"
                    >
                      <FiX />
                    </button>
                    
                    <Link to={`/product/${product._id}`}>
                      <img
                        src={getImageUrl(product.image) || createFallbackImage()}
                        alt={product.name}
                        style={{
                          width: '150px',
                          height: '150px',
                          objectFit: 'cover',
                          borderRadius: '8px',
                          marginBottom: '1rem'
                        }}
                        onError={(e) => {
                          if (!e.target.src.startsWith('data:')) {
                            e.target.src = createFallbackImage();
                          }
                        }}
                      />
                    </Link>
                    
                    <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                      <Link 
                        to={`/product/${product._id}`}
                        style={{ textDecoration: 'none', color: 'inherit' }}
                      >
                        {product.name}
                      </Link>
                    </h4>
                  </td>
                ))}
              </tr>
            </thead>
            
            <tbody>
              {/* Price Row */}
              <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                  Price
                </td>
                {filteredProducts.map((product) => (
                  <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary)' }}>
                      {formatPrice(product.price)}
                    </span>
                  </td>
                ))}
              </tr>
              
              {/* Rating Row */}
              <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                  Rating
                </td>
                {filteredProducts.map((product) => (
                  <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ display: 'flex', color: '#f59e0b' }}>
                        {renderStars(product.rating || 0)}
                      </div>
                      <span style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                        ({product.rating || 0})
                      </span>
                    </div>
                  </td>
                ))}
              </tr>
              
              {/* Category Row */}
              <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                  Category
                </td>
                {filteredProducts.map((product) => (
                  <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                    <span className="badge badge-primary">
                      {product.category}
                    </span>
                  </td>
                ))}
              </tr>
              
              {/* Stock Row */}
              <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                  Stock Status
                </td>
                {filteredProducts.map((product) => (
                  <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                    {product.inStock ? (
                      <span style={{ color: 'var(--success)', fontWeight: '600' }}>
                        ✓ In Stock ({product.stock})
                      </span>
                    ) : (
                      <span style={{ color: 'var(--danger)', fontWeight: '600' }}>
                        ✗ Out of Stock
                      </span>
                    )}
                  </td>
                ))}
              </tr>
              
              {/* Description Row */}
              <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                  Description
                </td>
                {filteredProducts.map((product) => (
                  <td key={product._id} style={{ padding: '1rem', textAlign: 'left', verticalAlign: 'top' }}>
                    <p style={{ 
                      fontSize: '0.875rem', 
                      color: 'var(--gray-600)', 
                      lineHeight: '1.5',
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {product.description || 'No description available'}
                    </p>
                  </td>
                ))}
              </tr>
              
              {/* Reviews Count Row */}
              <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                  Reviews
                </td>
                {filteredProducts.map((product) => (
                  <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                    <span style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                      {product.numReviews || 0} reviews
                    </span>
                  </td>
                ))}
              </tr>
              
              {/* Quality Rating Row */}
              <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                  Quality
                </td>
                {filteredProducts.map((product) => {
                  const specs = getProductSpecs(product);
                  return (
                    <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                      <span className={`badge ${specs.quality === 'Premium' ? 'badge-success' : specs.quality === 'Excellent' ? 'badge-primary' : 'badge-secondary'}`}>
                        {specs.quality}
                      </span>
                    </td>
                  );
                })}
              </tr>
              
              {/* Category-specific specs */}
              {filteredProducts.length > 0 && filteredProducts[0].category === 'electronics' && (
                <>
                  <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                      Brand
                    </td>
                    {filteredProducts.map((product) => {
                      const specs = getProductSpecs(product);
                      return (
                        <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                          {specs.brand}
                        </td>
                      );
                    })}
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                      Warranty
                    </td>
                    {filteredProducts.map((product) => {
                      const specs = getProductSpecs(product);
                      return (
                        <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                          {specs.warranty}
                        </td>
                      );
                    })}
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                      Connectivity
                    </td>
                    {filteredProducts.map((product) => {
                      const specs = getProductSpecs(product);
                      return (
                        <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                          {specs.connectivity}
                        </td>
                      );
                    })}
                  </tr>
                </>
              )}
              
              {filteredProducts.length > 0 && filteredProducts[0].category === 'clothing' && (
                <>
                  <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                      Material
                    </td>
                    {filteredProducts.map((product) => {
                      const specs = getProductSpecs(product);
                      return (
                        <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                          {specs.material}
                        </td>
                      );
                    })}
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                      Available Sizes
                    </td>
                    {filteredProducts.map((product) => {
                      const specs = getProductSpecs(product);
                      return (
                        <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                          {specs.sizes}
                        </td>
                      );
                    })}
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                      Colors
                    </td>
                    {filteredProducts.map((product) => {
                      const specs = getProductSpecs(product);
                      return (
                        <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                          {specs.colors}
                        </td>
                      );
                    })}
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                      Care Instructions
                    </td>
                    {filteredProducts.map((product) => {
                      const specs = getProductSpecs(product);
                      return (
                        <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                          {specs.careInstructions}
                        </td>
                      );
                    })}
                  </tr>
                </>
              )}
              
              {filteredProducts.length > 0 && filteredProducts[0].category === 'books' && (
                <>
                  <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                      Pages
                    </td>
                    {filteredProducts.map((product) => {
                      const specs = getProductSpecs(product);
                      return (
                        <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                          {specs.pages}
                        </td>
                      );
                    })}
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                      Language
                    </td>
                    {filteredProducts.map((product) => {
                      const specs = getProductSpecs(product);
                      return (
                        <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                          {specs.language}
                        </td>
                      );
                    })}
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                      Format
                    </td>
                    {filteredProducts.map((product) => {
                      const specs = getProductSpecs(product);
                      return (
                        <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                          {specs.format}
                        </td>
                      );
                    })}
                  </tr>
                </>
              )}
              
              {filteredProducts.length > 0 && filteredProducts[0].category === 'sports' && (
                <>
                  <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                      Material
                    </td>
                    {filteredProducts.map((product) => {
                      const specs = getProductSpecs(product);
                      return (
                        <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                          {specs.material}
                        </td>
                      );
                    })}
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                      Durability
                    </td>
                    {filteredProducts.map((product) => {
                      const specs = getProductSpecs(product);
                      return (
                        <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                          <span className="badge badge-success">{specs.durability}</span>
                        </td>
                      );
                    })}
                  </tr>
                </>
              )}
              
              {filteredProducts.length > 0 && filteredProducts[0].category === 'home' && (
                <>
                  <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                      Material
                    </td>
                    {filteredProducts.map((product) => {
                      const specs = getProductSpecs(product);
                      return (
                        <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                          {specs.material}
                        </td>
                      );
                    })}
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                      Assembly Required
                    </td>
                    {filteredProducts.map((product) => {
                      const specs = getProductSpecs(product);
                      return (
                        <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                          {specs.assembly}
                        </td>
                      );
                    })}
                  </tr>
                </>
              )}
              
              {/* Action Row */}
              <tr>
                <td style={{ padding: '1rem', fontWeight: '600', background: 'var(--gray-50)' }}>
                  Actions
                </td>
                {filteredProducts.map((product) => (
                  <td key={product._id} style={{ padding: '1rem', textAlign: 'center' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="btn btn-primary btn-sm"
                        disabled={!product.inStock}
                        style={{ width: '100%' }}
                      >
                        <FiShoppingCart size={16} />
                        Add to Cart
                      </button>
                      
                      <Link
                        to={`/product/${product._id}`}
                        className="btn btn-secondary btn-sm"
                        style={{ width: '100%', textDecoration: 'none' }}
                      >
                        View Details
                      </Link>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Tips */}
      <div className="card" style={{ marginTop: '2rem' }}>
        <div className="card-body">
          <h3 style={{ marginBottom: '1rem' }}>💡 Enhanced Comparison Tips</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div>
              <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>🎯 Best Practices</h4>
              <ul style={{ color: 'var(--gray-600)', lineHeight: '1.6', margin: 0 }}>
                <li>Compare products from the same category for meaningful results</li>
                <li>Use category filters to focus on relevant comparisons</li>
                <li>Compare up to 4 products at once</li>
                <li>Pay attention to quality ratings and review counts</li>
              </ul>
            </div>
            <div>
              <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>📊 Comparison Fields</h4>
              <ul style={{ color: 'var(--gray-600)', lineHeight: '1.6', margin: 0 }}>
                <li><strong>Electronics:</strong> Brand, warranty, connectivity</li>
                <li><strong>Clothing:</strong> Material, sizes, colors, care</li>
                <li><strong>Books:</strong> Pages, language, format</li>
                <li><strong>Sports:</strong> Material, durability</li>
                <li><strong>Home:</strong> Material, assembly requirements</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparePage;