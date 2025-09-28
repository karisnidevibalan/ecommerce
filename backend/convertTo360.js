const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect('mongodb://localhost:27017/ecommerce');

async function convertExistingProduct() {
  try {
    // CUSTOMIZE THIS SECTION
    const productName = 'iPhone 14 Pro';       // ← Change to existing product name
    const folderName = 'iphone360';            // ← Change to your folder name
    const imageCount = 24;                     // ← Change to your image count
    
    // Find an existing product by name
    const product = await Product.findOne({ name: productName });
    
    if (product) {
      // Generate image array automatically
      const images360 = [];
      for (let i = 1; i <= imageCount; i++) {
        const imageNumber = i.toString().padStart(3, '0');
        images360.push(`${folderName}/${imageNumber}.jpg`);
      }
      
      // Add 360° capability
      product.has360 = true;
      product.images360 = images360;
      product.image = `${folderName}/001.jpg`; // Update main image
      
      await product.save();
      console.log(`✅ Product "${productName}" converted to 360° successfully!`);
      console.log(`📁 Using folder: ${folderName}`);
      console.log(`🖼️ Total images: ${imageCount}`);
      console.log(`🆔 Product ID: ${product._id}`);
      console.log(`🌐 View at: http://localhost:3000/product/${product._id}`);
    } else {
      console.log(`❌ Product "${productName}" not found`);
      console.log('💡 Available products:');
      const allProducts = await Product.find({}, 'name');
      allProducts.forEach(p => console.log(`   - ${p.name}`));
    }
    
    process.exit();
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

convertExistingProduct();