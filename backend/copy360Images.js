const fs = require('fs');
const path = require('path');

// Script to copy 360° images from source to uploads directory
const SOURCE_DIR = 'c:\\Users\\karis\\ecommerce-pro\\public\\products';
const UPLOAD_DIR = path.join(__dirname, 'uploads');

const copy360Images = async () => {
  console.log('🔄 Copying 360° images to uploads directory...\n');
  
  const products360 = ['bag360', 'gun360', 'shoe360'];
  
  for (const productFolder of products360) {
    const sourcePath = path.join(SOURCE_DIR, productFolder);
    const targetPath = path.join(UPLOAD_DIR, productFolder);
    
    if (fs.existsSync(sourcePath)) {
      // Create target directory
      if (!fs.existsSync(targetPath)) {
        fs.mkdirSync(targetPath, { recursive: true });
      }
      
      // Copy all images
      const files = fs.readdirSync(sourcePath);
      const imageFiles = files.filter(file => /\.(jpg|jpeg|png|gif|webp)$/i.test(file));
      
      console.log(`📂 Copying ${productFolder}: ${imageFiles.length} images`);
      
      imageFiles.forEach(file => {
        const src = path.join(sourcePath, file);
        const dest = path.join(targetPath, file);
        
        try {
          fs.copyFileSync(src, dest);
        } catch (error) {
          console.error(`❌ Error copying ${file}:`, error.message);
        }
      });
      
      console.log(`✅ ${productFolder} completed\n`);
    } else {
      console.log(`❌ Source directory not found: ${sourcePath}\n`);
    }
  }
  
  console.log('🎯 Image copying completed!');
};

// Run the copy operation
copy360Images().catch(console.error);