# 🛒 Professional Ecommerce with 360° Product Viewer

A full-stack MERN ecommerce application featuring professional 360° product viewing capabilities.

## ✨ Features

### 🎮 360° Product Viewer
- **Interactive Rotation**: Drag to rotate products manually
- **Auto-Play**: Smooth automatic rotation with play/pause controls
- **Arrow Navigation**: Left/right arrows for step-by-step viewing
- **Fullscreen Mode**: Immersive full-screen viewing experience
- **Mobile Support**: Touch gestures for mobile devices
- **Professional UI**: Glass-morphism effects, progress bars, and animations

### 🛍️ Ecommerce Features
- User authentication (register/login)
- Product catalog with categories
- Shopping cart functionality
- Wishlist management
- Product comparison
- Order management
- Admin dashboard
- Responsive design

### 🔧 Technical Stack
- **Frontend**: React 18, Vite, React Router
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Styling**: CSS3 with modern animations
- **Icons**: React Icons (Feather Icons)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/karisnidevibalan/ecommerce.git
   cd ecommerce
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # Create .env file with:
   # MONGODB_URI=mongodb://localhost:27017/ecommerce
   # JWT_SECRET=your-secret-key
   # PORT=5000
   
   # Seed database with 360° products
   node add360Products.js
   
   # Start backend server
   npm start
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   
   # Start frontend development server
   npm run dev
   ```

4. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🎯 360° Product Demo

The application includes 3 products with 360° viewing:

1. **Premium Leather Handbag** (31 images)
   - Professional rotating view with drag controls
   
2. **Vintage Collectible Toy Gun** (32 images)
   - Smooth rotation with arrow navigation
   
3. **Professional Running Shoes** (36 images)
   - Full-screen viewing with mobile support

## 📁 Adding New 360° Products

### Step 1: Upload Images
Create a folder in `backend/uploads/` with your product images:
```
backend/uploads/
├── newproduct360/
│   ├── 001.jpg
│   ├── 002.jpg
│   ├── 003.jpg
│   └── ...
```

### Step 2: Add to Database
Edit `backend/addNewProduct360.js` and customize:
- `productName`: Your product name
- `folderName`: Your image folder name
- `imageCount`: Number of images
- `price`, `description`, `category`

Run: `node addNewProduct360.js`

## 🛠️ Development

### Available Scripts

**Backend**
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

**Frontend**
- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run preview` - Preview production build

### Project Structure
```
ecommerce/
├── backend/
│   ├── controllers/     # API controllers
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── uploads/         # 360° product images
│   └── utils/           # Utility functions
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React context
│   │   └── utils/       # Frontend utilities
│   └── public/
└── README.md
```

## 🎨 360° Viewer Features

- **Drag Rotation**: Mouse/touch drag for manual rotation
- **Arrow Controls**: Left/right navigation buttons
- **Auto-Play**: Smooth automatic rotation
- **Fullscreen**: Immersive viewing mode
- **Progress Bar**: Visual rotation progress
- **Loading States**: Professional loading animations
- **Mobile Optimized**: Touch gestures support

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🙋‍♂️ Support

For support or questions, please open an issue on GitHub.

---

**🎉 Enjoy exploring products in 360°!** 

Made with ❤️ using React, Node.js, and MongoDB