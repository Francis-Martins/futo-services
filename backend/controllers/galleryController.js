const pool = require('../config/db');
const { cloudinary } = require('../middleware/upload');

// ── UPLOAD GALLERY IMAGE ──
const uploadImage = async (req, res) => {
  const user_id = req.user.id;

  try {
    // Get provider id
    const providerResult = await pool.query(
      'SELECT id FROM providers WHERE user_id = $1', [user_id]
    );

    if (providerResult.rows.length === 0) {
      return res.status(404).json({ message: 'Provider profile not found' });
    }

    const provider_id = providerResult.rows[0].id;

    // Check gallery limit (max 12 photos)
    const countResult = await pool.query(
      'SELECT COUNT(*) FROM gallery WHERE provider_id = $1', [provider_id]
    );

    if (parseInt(countResult.rows[0].count) >= 12) {
      return res.status(400).json({ message: 'Gallery limit reached (max 12 photos)' });
    }

    // Save image URL from Cloudinary to database
    const image_url = req.file.path;

    const newImage = await pool.query(
      `INSERT INTO gallery (provider_id, image_url)
       VALUES ($1, $2)
       RETURNING *`,
      [provider_id, image_url]
    );

    res.status(201).json({
      message: 'Image uploaded successfully',
      image: newImage.rows[0]
    });

  } catch (error) {
    console.error('Upload image error:', error);
    res.status(500).json({ message: 'Server error uploading image' });
  }
};

// ── UPLOAD PROFILE PHOTO ──
const uploadProfilePhoto = async (req, res) => {
  const user_id = req.user.id;

  try {
    const image_url = req.file.path;

    const result = await pool.query(
      `UPDATE providers
       SET profile_photo = $1
       WHERE user_id = $2
       RETURNING *`,
      [image_url, user_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Provider profile not found' });
    }

    res.json({
      message: 'Profile photo updated successfully',
      provider: result.rows[0]
    });

  } catch (error) {
    console.error('Upload profile photo error:', error);
    res.status(500).json({ message: 'Server error uploading profile photo' });
  }
};

// ── GET GALLERY FOR A PROVIDER ──
const getGallery = async (req, res) => {
  const { provider_id } = req.params;

  try {
    const result = await pool.query(
      `SELECT * FROM gallery
       WHERE provider_id = $1
       ORDER BY created_at DESC`,
      [provider_id]
    );

    res.json({
      count: result.rows.length,
      gallery: result.rows
    });

  } catch (error) {
    console.error('Get gallery error:', error);
    res.status(500).json({ message: 'Server error fetching gallery' });
  }
};

// ── DELETE A GALLERY IMAGE ──
const deleteImage = async (req, res) => {
  const { image_id } = req.params;
  const user_id = req.user.id;

  try {
    // Make sure this image belongs to the logged in provider
    const check = await pool.query(
      `SELECT g.* FROM gallery g
       JOIN providers p ON g.provider_id = p.id
       WHERE g.id = $1 AND p.user_id = $2`,
      [image_id, user_id]
    );

    if (check.rows.length === 0) {
      return res.status(404).json({ message: 'Image not found or not yours' });
    }

    // Delete from Cloudinary
    const imageUrl = check.rows[0].image_url;
    const publicId = imageUrl.split('/').slice(-2).join('/').split('.')[0];
    await cloudinary.uploader.destroy(publicId);

    // Delete from database
    await pool.query('DELETE FROM gallery WHERE id = $1', [image_id]);

    res.json({ message: 'Image deleted successfully' });

  } catch (error) {
    console.error('Delete image error:', error);
    res.status(500).json({ message: 'Server error deleting image' });
  }
};

module.exports = {
  uploadImage,
  uploadProfilePhoto,
  getGallery,
  deleteImage
};