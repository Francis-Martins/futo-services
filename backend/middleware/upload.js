const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
require('dotenv').config();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Configure storage for profile photos
const profileStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'futo-services/profiles',
    allowed_formats: ['jpg', 'jpeg', 'png'],
    transformation: [{ width: 400, height: 400, crop: 'fill' }]
  }
});

// Configure storage for gallery images
const galleryStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'futo-services/gallery',
    allowed_formats: ['jpg', 'jpeg', 'png'],
    transformation: [{ width: 800, height: 600, crop: 'fill' }]
  }
});

const uploadProfile = multer({ storage: profileStorage });
const uploadGallery = multer({ storage: galleryStorage });

module.exports = { uploadProfile, uploadGallery, cloudinary };