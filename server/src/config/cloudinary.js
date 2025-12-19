
// Import Cloudinary SDK for cloud storage
import { v2 as cloudinary } from 'cloudinary';

// Import CloudinaryStorage to connect Multer with Cloudinary
import { CloudinaryStorage } from 'multer-storage-cloudinary';

// Import Multer for file upload handling
import multer from 'multer';

// Configure Cloudinary with credentials from environment variables
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Create storage engine that uploads files to Cloudinary
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    // Folder name where images will be stored
    folder: 'quiz-app-uploads',
    // Only allow these image formats
    allowed_formats: ['jpg', 'png', 'jpeg'],
  },
});

// Export upload middleware configured with Cloudinary storage
export const upload = multer({ storage });