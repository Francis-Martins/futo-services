const pool = require('../config/db');

// ── SUBMIT A REVIEW ──
const submitReview = async (req, res) => {
  const { rating, review_text } = req.body;
  const provider_id = parseInt(req.params.provider_id);
  const client_id = req.user.id;

  try {
    // Make sure the reviewer is a client not a provider
    const userCheck = await pool.query(
      'SELECT role FROM users WHERE id = $1', [client_id]
    );

    if (userCheck.rows[0].role !== 'client') {
      return res.status(403).json({ message: 'Only clients can submit reviews' });
    }

    // Check provider exists
    const providerCheck = await pool.query(
      'SELECT id FROM providers WHERE id = $1', [provider_id]
    );

    if (providerCheck.rows.length === 0) {
      return res.status(404).json({ message: 'Provider not found' });
    }

    // Check if client already reviewed this provider
    const existing = await pool.query(
      'SELECT id FROM reviews WHERE provider_id = $1 AND client_id = $2',
      [provider_id, client_id]
    );

    if (existing.rows.length > 0) {
      return res.status(400).json({ message: 'You have already reviewed this provider' });
    }

    // Insert the review
    const newReview = await pool.query(
      `INSERT INTO reviews (provider_id, client_id, rating, review_text)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [provider_id, client_id, rating, review_text]
    );

    // Update provider avg_rating and review_count
    await pool.query(
      `UPDATE providers
       SET 
         avg_rating = (
           SELECT ROUND(AVG(rating)::numeric, 1)
           FROM reviews
           WHERE provider_id = $1
         ),
         review_count = (
           SELECT COUNT(*)
           FROM reviews
           WHERE provider_id = $1
         )
       WHERE id = $1`,
      [provider_id]
    );

    res.status(201).json({
      message: 'Review submitted successfully',
      review: newReview.rows[0]
    });

  } catch (error) {
    console.error('Submit review error:', error);
    res.status(500).json({ message: 'Server error submitting review' });
  }
};

// ── GET ALL REVIEWS FOR A PROVIDER ──
const getProviderReviews = async (req, res) => {
  const provider_id = parseInt(req.params.provider_id);

  try {
    const result = await pool.query(
      `SELECT 
        r.*,
        u.first_name,
        u.last_name
       FROM reviews r
       JOIN users u ON r.client_id = u.id
       WHERE r.provider_id = $1
       ORDER BY r.created_at DESC`,
      [provider_id]
    );

    res.json({
      count: result.rows.length,
      reviews: result.rows
    });

  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({ message: 'Server error fetching reviews' });
  }
};

// ── DELETE A REVIEW ──
const deleteReview = async (req, res) => {
  const review_id = parseInt(req.params.review_id);
  const client_id = req.user.id;

  try {
    // Make sure this review belongs to the logged in client
    const review = await pool.query(
      'SELECT * FROM reviews WHERE id = $1 AND client_id = $2',
      [review_id, client_id]
    );

    if (review.rows.length === 0) {
      return res.status(404).json({ message: 'Review not found or not yours' });
    }

    const provider_id = review.rows[0].provider_id;

    // Delete the review
    await pool.query('DELETE FROM reviews WHERE id = $1', [review_id]);

    // Recalculate provider rating after deletion
    await pool.query(
      `UPDATE providers
       SET
         avg_rating = COALESCE((
           SELECT ROUND(AVG(rating)::numeric, 1)
           FROM reviews WHERE provider_id = $1
         ), 0),
         review_count = (
           SELECT COUNT(*) FROM reviews WHERE provider_id = $1
         )
       WHERE id = $1`,
      [provider_id]
    );

    res.json({ message: 'Review deleted successfully' });

  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({ message: 'Server error deleting review' });
  }
};

module.exports = { submitReview, getProviderReviews, deleteReview };