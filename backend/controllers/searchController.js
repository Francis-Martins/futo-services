const pool = require('../config/db');

// ── SEARCH PROVIDERS ──
const searchProviders = async (req, res) => {
  const { q, category } = req.query;

  try {
    let query = `
      SELECT 
        p.*,
        u.first_name,
        u.last_name,
        COALESCE(
          json_agg(DISTINCT s.*) FILTER (WHERE s.id IS NOT NULL), '[]'
        ) AS services
      FROM providers p
      JOIN users u ON p.user_id = u.id
      LEFT JOIN services s ON s.provider_id = p.id
    `;

    const conditions = [];
    const values = [];
    let count = 1;

    // Keyword search
    if (q && q.trim() !== '') {
      conditions.push(`(
        p.business_name ILIKE $${count} OR
        p.description   ILIKE $${count} OR
        p.category      ILIKE $${count} OR
        p.area          ILIKE $${count} OR
        EXISTS (
          SELECT 1 FROM services s2
          WHERE s2.provider_id = p.id
          AND s2.name ILIKE $${count}
        )
      )`);
      values.push(`%${q}%`);
      count++;
    }

    // Category filter
    if (category && category !== 'All') {
      conditions.push(`p.category = $${count}`);
      values.push(category);
      count++;
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += `
      GROUP BY p.id, u.first_name, u.last_name
      ORDER BY p.avg_rating DESC, p.review_count DESC
    `;

    const result = await pool.query(query, values);

    res.json({
      count: result.rows.length,
      providers: result.rows
    });

  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ message: 'Server error during search' });
  }
};

module.exports = { searchProviders };