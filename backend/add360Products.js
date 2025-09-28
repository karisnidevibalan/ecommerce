const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

// Generate 360° image arrays for each product
const generateImageArray = (folderName, count) => {
  const images = [];
  for (let i = 1; i <= count; i++) {
    const imageNumber = i.toString().padStart(3, '0');
    images.push(`${folderName}/${imageNumber}.jpg`);
  }
  return images;
};

// 360° Products with actual image sets
const products360 = [
  {
    name: "Premium Leather Handbag",
    description: "Elegant leather handbag crafted from genuine Italian leather. Features multiple compartments, adjustable straps, and timeless design perfect for any occasion.",
    price: 299.99,
    image: "bag360/001.jpg",
    category: "clothing", // Using 'clothing' as it's the closest valid category
    stock: 15,
    rating: 4.8,
    numReviews: 156,
    inStock: true,
    images360: generateImageArray('bag360', 31),
    has360: true
  },
  {
    name: "Vintage Collectible Toy Gun",
    description: "Classic vintage-style toy gun with authentic details and premium metal construction. Perfect for collectors, cosplay, or display. Non-functional replica.",
    price: 89.99,
    image: "gun360/001.jpg", 
    category: "other", // Using 'other' for collectibles
    stock: 8,
    rating: 4.5,
    numReviews: 23,
    inStock: true,
    images360: generateImageArray('gun360', 32),
    has360: true
  },
  {
    name: "Professional Running Shoes",
    description: "High-performance running shoes with advanced cushioning technology, breathable mesh upper, and durable rubber outsole. Designed for serious athletes.",
    price: 159.99,
    image: "shoe360/001.jpg",
    category: "sports", // 'sports' is valid
    stock: 25,
    rating: 4.7,
    numReviews: 89,
    inStock: true,
    images360: generateImageArray('shoe360', 36),
    has360: true
  }
];

const add360Products = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Add the 360° products
    for (const productData of products360) {
      // Check if product already exists
      const existingProduct = await Product.findOne({ name: productData.name });
      
      if (existingProduct) {
        // Update existing product with 360° data
        await Product.findOneAndUpdate(
          { name: productData.name },
          productData,
          { new: true }
        );
        console.log(`✅ Updated: ${productData.name} with 360° images (${productData.images360.length} images)`);
      } else {
        // Create new product
        await Product.create(productData);
        console.log(`🆕 Created: ${productData.name} with 360° images (${productData.images360.length} images)`);
      }
    }

    console.log('\n🎉 360° Products added successfully!');
    console.log('\n📋 Products with 360° View:');
    
    const all360Products = await Product.find({ has360: true });
    all360Products.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price} (${product.images360?.length || 0} images)`);
    });

    console.log(`\n✅ Total products with 360° view: ${all360Products.length}`);
    
  } catch (error) {
    console.error('❌ Error adding 360° products:', error);
  } finally {
    mongoose.connection.close();
  }
};

// Run the script
add360Products();