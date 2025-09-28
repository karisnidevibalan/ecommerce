const fs = require('fs');
const path = require('path');

// Script to help organize and prepare 360-degree images
// This script will help you structure your images from c:\Users\karis\ecommerce-pro\public\products

const PRODUCTS_SOURCE_DIR = 'c:\\Users\\karis\\ecommerce-pro\\public\\products';
const UPLOAD_DIR = path.join(__dirname, 'uploads');

// Function to organize 360 images for each product
const organize360Images = () => {
  console.log('🔄 Starting 360° Image Organization...\n');
  
  // Check if source directory exists
  if (!fs.existsSync(PRODUCTS_SOURCE_DIR)) {
    console.log(`❌ Source directory not found: ${PRODUCTS_SOURCE_DIR}`);
    console.log('Please ensure the directory exists and contains product images.\n');
    return;
  }
  
  // Create uploads directory if it doesn't exist
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    console.log(`✅ Created uploads directory: ${UPLOAD_DIR}\n`);
  }
  
  try {
    // Read the source directory
    const items = fs.readdirSync(PRODUCTS_SOURCE_DIR);
    console.log(`📁 Found ${items.length} items in source directory:\n`);
    
    items.forEach((item, index) => {
      const itemPath = path.join(PRODUCTS_SOURCE_DIR, item);
      const stats = fs.statSync(itemPath);
      
      if (stats.isDirectory()) {
        console.log(`${index + 1}. 📂 ${item}/ (Directory - potential 360° set)`);
        
        // Check if directory contains images
        const imageFiles = fs.readdirSync(itemPath).filter(file => {
          return /\.(jpg|jpeg|png|gif|webp)$/i.test(file);
        });
        
        if (imageFiles.length >= 8) {
          console.log(`   ✅ Contains ${imageFiles.length} images - Good for 360° view`);
          console.log(`   📋 Sample files: ${imageFiles.slice(0, 3).join(', ')}${imageFiles.length > 3 ? '...' : ''}`);
        } else if (imageFiles.length > 0) {
          console.log(`   ⚠️  Contains ${imageFiles.length} images - May need more for smooth 360°`);
        } else {
          console.log(`   ❌ No images found in directory`);
        }
        
      } else if (/\.(jpg|jpeg|png|gif|webp)$/i.test(item)) {
        console.log(`${index + 1}. 🖼️  ${item} (Single image)`);
      } else {
        console.log(`${index + 1}. 📄 ${item} (Other file)`);
      }
    });
    
  } catch (error) {
    console.error('❌ Error reading source directory:', error.message);
  }
  
  console.log('\n📋 Recommendations for 360° Product Images:');
  console.log('1. Each product should have its own folder');
  console.log('2. Minimum 8 images per product for smooth rotation');
  console.log('3. 24-36 images recommended for best experience');
  console.log('4. Images should be named sequentially (001.jpg, 002.jpg, etc.)');
  console.log('5. All images should have consistent lighting and background');
  console.log('\n🔧 To set up 360° images:');
  console.log('1. Create folders for each product in the source directory');
  console.log('2. Add sequential images for each angle');
  console.log('3. Update the product database with images360 array');
  console.log('4. Set has360: true for products with 360° capability');
};

// Function to generate database entries for 360 products
const generate360DatabaseEntries = () => {
  console.log('\n📝 Sample Database Entries for 360° Products:\n');
  
  const sample360Products = [
    {
      name: 'Product Name',
      images360: [
        'product_001.jpg', 'product_002.jpg', 'product_003.jpg', 'product_004.jpg',
        'product_005.jpg', 'product_006.jpg', 'product_007.jpg', 'product_008.jpg',
        // ... more images
      ],
      has360: true
    }
  ];
  
  console.log('JavaScript object structure:');
  console.log(JSON.stringify(sample360Products[0], null, 2));
  
  console.log('\n🔄 To implement:');
  console.log('1. Copy this structure to your seedDatabase.js');
  console.log('2. Replace image paths with your actual image filenames');
  console.log('3. Set has360: true for products with 360° capability');
  console.log('4. Run the seed script to update your database');
};

// Main execution
console.log('🎯 360° Product Image Setup Tool\n');
console.log('This tool helps you organize and set up 360-degree product images.\n');

organize360Images();
generate360DatabaseEntries();

console.log('\n✨ Setup complete! Check the recommendations above.');
console.log('💡 For best results, ensure your product images are:');
console.log('   - High quality and consistent');
console.log('   - Taken at regular intervals (every 10-15 degrees)');
console.log('   - Well-lit with neutral background');
console.log('   - Same size and aspect ratio');

module.exports = {
  organize360Images,
  generate360DatabaseEntries
};