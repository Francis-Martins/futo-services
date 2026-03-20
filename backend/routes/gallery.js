const express = require('express');
const router = express.Router();
const {
  uploadImage,
  uploadProfilePhoto,
  getGallery,
  deleteImage
} = require('../controllers/galleryController');
const { protect } = require('../middleware/auth');
const { uploadGallery, uploadProfile } = require('../middleware/upload');

// Public
router.get('/:provider_id', getGallery);

// Protected
router.post('/upload',         protect, uploadGallery.single('image'),  uploadImage);
router.post('/profile-photo',  protect, uploadProfile.single('image'),  uploadProfilePhoto);
router.delete('/delete/:image_id', protect, deleteImage);
module.exports = router;