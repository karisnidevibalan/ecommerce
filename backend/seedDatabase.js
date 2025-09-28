const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

// Sample products data
const sampleProducts = [
  {
    name: "iPhone 16 Pro",
    description: "The latest iPhone with advanced camera system, A18 Pro chip, and titanium design. Features include ProMotion display, Face ID, and wireless charging.",
    price: 999.99,
    image: "iphone16pro.png",
    category: "electronics",
    stock: 50,
    rating: 4.8,
    numReviews: 124,
    inStock: true,
    images360: [
      "iphone16pro.png", "iphone16pro.png", "iphone16pro.png", "iphone16pro.png",
      "iphone16pro.png", "iphone16pro.png", "iphone16pro.png", "iphone16pro.png",
      "iphone16pro.png", "iphone16pro.png", "iphone16pro.png", "iphone16pro.png"
    ],
    has360: true
  },
  {
    name: "Wireless Gaming Mouse",
    description: "High-precision wireless gaming mouse with RGB lighting, programmable buttons, and ultra-fast response time. Perfect for competitive gaming.",
    price: 79.99,
    image: "wireless mouse.png",
    category: "electronics",
    stock: 75,
    rating: 4.5,
    numReviews: 89,
    inStock: true,
    images360: [
      "wireless mouse.png", "wireless mouse.png", "wireless mouse.png", "wireless mouse.png",
      "wireless mouse.png", "wireless mouse.png", "wireless mouse.png", "wireless mouse.png",
      "wireless mouse.png", "wireless mouse.png"
    ],
    has360: true
  },
  {
    name: "Premium Cotton T-Shirt",
    description: "Comfortable and stylish cotton t-shirt made from 100% organic cotton. Available in multiple colors and sizes.",
    price: 29.99,
    image: "tshirt.png",
    category: "clothing",
    stock: 100,
    rating: 4.3,
    numReviews: 156,
    inStock: true,
    images360: []
  },
  {
    name: "Cozy Winter Sweater",
    description: "Warm and comfortable wool blend sweater perfect for cold weather. Features ribbed cuffs and hem with a relaxed fit.",
    price: 89.99,
    image: "sweater.png",
    category: "clothing",
    stock: 45,
    rating: 4.6,
    numReviews: 78,
    inStock: true,
    images360: []
  },
  {
    name: "Programming Guide Book",
    description: "Comprehensive guide to modern programming practices. Covers multiple languages and frameworks with practical examples.",
    price: 49.99,
    image: "book.png",
    category: "books",
    stock: 30,
    rating: 4.7,
    numReviews: 203,
    inStock: true,
    images360: []
  },
  {
    name: "Modern Home Decor",
    description: "Elegant home decoration piece that adds sophistication to any room. Made from high-quality materials with contemporary design.",
    price: 149.99,
    image: "homedecor.png",
    category: "home",
    stock: 25,
    rating: 4.4,
    numReviews: 67,
    inStock: true,
    images360: [
      "homedecor.png", "homedecor.png", "homedecor.png", "homedecor.png",
      "homedecor.png", "homedecor.png", "homedecor.png", "homedecor.png",
      "homedecor.png", "homedecor.png", "homedecor.png", "homedecor.png",
      "homedecor.png", "homedecor.png", "homedecor.png", "homedecor.png"
    ],
    has360: true
  },
  {
    name: "Professional Cricket Ball",
    description: "Official size and weight cricket ball made from premium leather. Perfect for professional matches and practice sessions.",
    price: 34.99,
    image: "sportsballforcricket.png",
    category: "sports",
    stock: 60,
    rating: 4.2,
    numReviews: 45,
    inStock: true,
    images360: []
  },
  // Additional products for better comparison testing
  {
    name: "Samsung Galaxy S24",
    description: "Latest Samsung flagship with advanced AI features, 200MP camera, and S Pen support. Features Dynamic AMOLED display.",
    price: 849.99,
    image: "iphone16pro.png", // Using same image for demo
    category: "electronics",
    stock: 40,
    rating: 4.6,
    numReviews: 98,
    inStock: true,
    images360: []
  },
  {
    name: "Gaming Mechanical Keyboard",
    description: "RGB mechanical gaming keyboard with Cherry MX switches, programmable macros, and aircraft-grade aluminum frame.",
    price: 159.99,
    image: "wireless mouse.png", // Using same image for demo
    category: "electronics",
    stock: 35,
    rating: 4.9,
    numReviews: 167,
    inStock: true,
    images360: []
  },
  {
    name: "Designer Hoodie",
    description: "Premium quality hoodie with modern design, soft fleece interior, and adjustable drawstring hood. Perfect casual wear.",
    price: 119.99,
    image: "sweater.png", // Using same image for demo
    category: "clothing",
    stock: 55,
    rating: 4.5,
    numReviews: 134,
    inStock: true,
    images360: []
  }
];

// Connect to MongoDB and seed data
async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('Connected to MongoDB');
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    // Insert sample products
    const insertedProducts = await Product.insertMany(sampleProducts);
    console.log(`Successfully seeded ${insertedProducts.length} products`);
    
    // Display inserted products
    insertedProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price}`);
    });
    
    console.log('\nDatabase seeding completed successfully!');
    process.exit(0);
    
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seed function
seedDatabase();