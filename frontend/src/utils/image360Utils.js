// Utility functions for handling 360-degree product images
export const detect360Images = (product) => {
  // Check if product has 360 images array
  if (product.images360 && Array.isArray(product.images360) && product.images360.length > 0) {
    return product.images360;
  }
  
  // If product has multiple images, assume they can be used for 360 view
  if (product.images && Array.isArray(product.images) && product.images.length >= 8) {
    return product.images;
  }
  
  // Check for naming pattern like product_001.jpg, product_002.jpg, etc.
  if (product.images360Path) {
    return generate360ImagePaths(product.images360Path, product.images360Count || 36);
  }
  
  return null;
};

export const generate360ImagePaths = (basePath, count = 36) => {
  const images = [];
  for (let i = 1; i <= count; i++) {
    const imageNumber = i.toString().padStart(3, '0');
    images.push(`${basePath}_${imageNumber}.jpg`);
  }
  return images;
};

export const getImageUrl = (imagePath, baseUrl = 'http://localhost:5000') => {
  if (!imagePath) return null;
  if (imagePath.startsWith('http')) return imagePath;
  
  // Handle different path formats
  const cleanPath = imagePath.startsWith('uploads/') ? imagePath.substring(8) : imagePath;
  return `${baseUrl}/uploads/${cleanPath}`;
};

export const has360View = (product) => {
  const images360 = detect360Images(product);
  return images360 && images360.length >= 8; // Minimum 8 images for smooth 360 view
};

// Create 360 image data structure for products
export const create360ProductData = (productName, imageFolder, imageCount = 36) => {
  return {
    images360Path: `products/${imageFolder}/${productName}`,
    images360Count: imageCount,
    has360: true
  };
};