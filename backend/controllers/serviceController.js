const pool = require('../config/db');

// ── ADD A SERVICE ──
const addService = async (req, res) => {
  const { name, description } = req.body;
  const user_id = req.user.id;

  try {
    // Get the provider profile for this user
    const providerResult = await pool.query(
      'SELECT id FROM providers WHERE user_id = $1', [user_id]
    );

    if (providerResult.rows.length === 0) {
      return res.status(404).json({ message: 'Provider profile not found' });
    }

    const provider_id = providerResult.rows[0].id;

    const newService = await pool.query(
      `INSERT INTO services (provider_id, name, description)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [provider_id, name, description]
    );

    res.status(201).json({
      message: 'Service added successfully',
      service: newService.rows[0]
    });

  } catch (error) {
    console.error('Add service error:', error);
    res.status(500).json({ message: 'Server error adding service' });
  }
};

// ── GET ALL SERVICES FOR A PROVIDER ──
const getProviderServices = async (req, res) => {
  const { provider_id } = req.params;

  try {
    const result = await pool.query(
      `SELECT * FROM services
       WHERE provider_id = $1
       ORDER BY created_at ASC`,
      [provider_id]
    );

    res.json({
      count: result.rows.length,
      services: result.rows
    });

  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ message: 'Server error fetching services' });
  }
};

// ── UPDATE A SERVICE ──
const updateService = async (req, res) => {
  const { name, description } = req.body;
  const { service_id } = req.params;
  const user_id = req.user.id;

  try {
    // Make sure this service belongs to the logged in provider
    const check = await pool.query(
      `SELECT s.id FROM services s
       JOIN providers p ON s.provider_id = p.id
       WHERE s.id = $1 AND p.user_id = $2`,
      [service_id, user_id]
    );

    if (check.rows.length === 0) {
      return res.status(404).json({ message: 'Service not found or not yours' });
    }

    const updated = await pool.query(
      `UPDATE services
       SET name = $1, description = $2
       WHERE id = $3
       RETURNING *`,
      [name, description, service_id]
    );

    res.json({
      message: 'Service updated successfully',
      service: updated.rows[0]
    });

  } catch (error) {
    console.error('Update service error:', error);
    res.status(500).json({ message: 'Server error updating service' });
  }
};

// ── DELETE A SERVICE ──
const deleteService = async (req, res) => {
  const { service_id } = req.params;
  const user_id = req.user.id;

  try {
    // Make sure this service belongs to the logged in provider
    const check = await pool.query(
      `SELECT s.id FROM services s
       JOIN providers p ON s.provider_id = p.id
       WHERE s.id = $1 AND p.user_id = $2`,
      [service_id, user_id]
    );

    if (check.rows.length === 0) {
      return res.status(404).json({ message: 'Service not found or not yours' });
    }

    await pool.query('DELETE FROM services WHERE id = $1', [service_id]);

    res.json({ message: 'Service deleted successfully' });

  } catch (error) {
    console.error('Delete service error:', error);
    res.status(500).json({ message: 'Server error deleting service' });
  }
};

module.exports = {
  addService,
  getProviderServices,
  updateService,
  deleteService
};