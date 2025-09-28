const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect('mongodb://localhost:27017/ecommerce');

async function addNew360Product() {
  try {
    // CUSTOMIZE THIS SECTION FOR YOUR NEW PRODUCT
    const productName = 'Premium Smart Watch';  // ← Change this
    const folderName = 'watch360';              // ← Change this
    const imageCount = 36;                      // ← Change this
    const price = 299.99;                       // ← Change this
    const description = 'Premium smartwatch with advanced features and elegant design'; // ← Change this
    const category = 'electronics';             // ← Change this (electronics, clothing, books, home, sports, other)
    
    // Generate image array automatically
    const images360 = [];
    for (let i = 1; i <= imageCount; i++) {
      const imageNumber = i.toString().padStart(3, '0'); // 001, 002, 003...
      images360.push(`${folderName}/${imageNumber}.jpg`);
    }

    const newProduct = new Product({
      name: productName,
      description: description,
      price: price,
      image: `${folderName}/001.jpg`, // First image as main image
      category: category,
      stock: 50,
      rating: 4.5,
      numReviews: 15,
      inStock: true,
      has360: true,
      images360: images360
    });

    await newProduct.save();
    console.log(`✅ New 360° product "${productName}" added successfully!`);
    console.log(`📁 Using folder: ${folderName}`);
    console.log(`🖼️ Total images: ${imageCount}`);
    console.log(`🆔 Product ID: ${newProduct._id}`);
    console.log(`🌐 View at: http://localhost:3000/product/${newProduct._id}`);
    process.exit();
  } catch (error) {
    console.error('❌ Error adding product:', error);
    process.exit(1);
  }
}

addNew360Product();