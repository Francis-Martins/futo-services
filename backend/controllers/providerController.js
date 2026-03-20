const pool = require('../config/db');

// ── CREATE PROVIDER PROFILE ──
const createProvider = async (req, res) => {
  const { business_name, category, description, whatsapp, phone, email, area } = req.body;
  const user_id = req.user.id;

  try {
    const existing = await pool.query('SELECT * FROM providers WHERE user_id = $1', [user_id]);
    if (existing.rows.length > 0) {
      return res.status(400).json({ message: 'Provider profile already exists' });
    }

    const newProvider = await pool.query(
      `INSERT INTO providers (user_id, business_name, category, description, whatsapp, phone, email, area)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [user_id, business_name, category, description, whatsapp, phone, email, area]
    );

    res.status(201).json({ message: 'Provider profile created successfully', provider: newProvider.rows[0] });
  } catch (error) {
    console.error('Create provider error:', error);
    res.status(500).json({ message: 'Server error creating provider profile' });
  }
};

// ── GET ALL PROVIDERS ──
const getAllProviders = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT p.*, u.first_name, u.last_name,
        COALESCE(json_agg(DISTINCT s.*) FILTER (WHERE s.id IS NOT NULL), '[]') AS services,
        COALESCE(json_agg(DISTINCT g.*) FILTER (WHERE g.id IS NOT NULL), '[]') AS gallery
       FROM providers p
       JOIN users u ON p.user_id = u.id
       LEFT JOIN services s ON s.provider_id = p.id
       LEFT JOIN gallery g ON g.provider_id = p.id
       GROUP BY p.id, u.first_name, u.last_name
       ORDER BY p.created_at DESC`
    );
    res.json({ providers: result.rows });
  } catch (error) {
    console.error('Get all providers error:', error);
    res.status(500).json({ message: 'Server error fetching providers' });
  }
};

// ── GET SINGLE PROVIDER (also tracks profile view) ──
const getProviderById = async (req, res) => {
  const { id } = req.params;

  try {
    // Increment profile views
    await pool.query(
      'UPDATE providers SET profile_views = profile_views + 1 WHERE id = $1',
      [id]
    );

    const result = await pool.query(
      `SELECT p.*, u.first_name, u.last_name,
        COALESCE(json_agg(DISTINCT s.*) FILTER (WHERE s.id IS NOT NULL), '[]') AS services,
        COALESCE(json_agg(DISTINCT g.*) FILTER (WHERE g.id IS NOT NULL), '[]') AS gallery,
        COALESCE(
          json_agg(
            DISTINCT jsonb_build_object(
              'id', r.id,
              'rating', r.rating,
              'review_text', r.review_text,
              'created_at', r.created_at,
              'client_name', u2.first_name || ' ' || u2.last_name
            )
          ) FILTER (WHERE r.id IS NOT NULL), '[]'
        ) AS reviews
       FROM providers p
       JOIN users u ON p.user_id = u.id
       LEFT JOIN services s ON s.provider_id = p.id
       LEFT JOIN gallery g ON g.provider_id = p.id
       LEFT JOIN reviews r ON r.provider_id = p.id
       LEFT JOIN users u2 ON r.client_id = u2.id
       WHERE p.id = $1
       GROUP BY p.id, u.first_name, u.last_name`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Provider not found' });
    }

    res.json({ provider: result.rows[0] });
  } catch (error) {
    console.error('Get provider error:', error);
    res.status(500).json({ message: 'Server error fetching provider' });
  }
};

// ── TRACK WHATSAPP CONTACT ──
const trackWhatsApp = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query(
      'UPDATE providers SET whatsapp_contacts = whatsapp_contacts + 1 WHERE id = $1',
      [id]
    );
    res.json({ success: true });
  } catch (error) {
    console.error('Track WhatsApp error:', error);
    res.status(500).json({ message: 'Server error tracking WhatsApp contact' });
  }
};

// ── UPDATE PROVIDER PROFILE ──
const updateProvider = async (req, res) => {
  const { business_name, category, description, whatsapp, phone, email, area } = req.body;
  const user_id = req.user.id;

  try {
    const result = await pool.query(
      `UPDATE providers
       SET business_name = $1, category = $2, description = $3,
           whatsapp = $4, phone = $5, email = $6, area = $7
       WHERE user_id = $8 RETURNING *`,
      [business_name, category, description, whatsapp, phone, email, area, user_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Provider profile not found' });
    }

    res.json({ message: 'Profile updated successfully', provider: result.rows[0] });
  } catch (error) {
    console.error('Update provider error:', error);
    res.status(500).json({ message: 'Server error updating provider profile' });
  }
};

// ── GET MY PROVIDER PROFILE ──
const getMyProfile = async (req, res) => {
  const user_id = req.user.id;

  try {
    const result = await pool.query(
      `SELECT p.*, u.first_name, u.last_name,
        COALESCE(json_agg(DISTINCT s.*) FILTER (WHERE s.id IS NOT NULL), '[]') AS services,
        COALESCE(json_agg(DISTINCT g.*) FILTER (WHERE g.id IS NOT NULL), '[]') AS gallery
       FROM providers p
       JOIN users u ON p.user_id = u.id
       LEFT JOIN services s ON s.provider_id = p.id
       LEFT JOIN gallery g ON g.provider_id = p.id
       WHERE p.user_id = $1
       GROUP BY p.id, u.first_name, u.last_name`,
      [user_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'No provider profile found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get my profile error:', error);
    res.status(500).json({ message: 'Server error fetching your profile' });
  }
};

module.exports = {
  createProvider,
  getAllProviders,
  getProviderById,
  trackWhatsApp,
  updateProvider,
  getMyProfile
};