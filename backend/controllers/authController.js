const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ── REGISTER ──
const register = async (req, res) => {
  const {
    first_name, last_name, email, password, role,
    // Provider-specific fields
    business_name, category, whatsapp, phone, area, description
  } = req.body;

  try {
    // Check if email already exists
    const existingUser = await pool.query(
      'SELECT * FROM users WHERE email = $1', [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Insert new user
    const newUser = await pool.query(
      `INSERT INTO users (first_name, last_name, email, password, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, first_name, last_name, email, role`,
      [first_name, last_name, email, hashedPassword, role]
    );

    const user = newUser.rows[0];

    // If provider, also create providers record
    let providerData = null;
    if (role === 'provider') {
      if (!business_name || !category) {
        return res.status(400).json({ message: 'Business name and category are required for providers' });
      }

      const newProvider = await pool.query(
        `INSERT INTO providers (user_id, business_name, category, whatsapp, phone, email, area, description)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING *`,
        [user.id, business_name, category, whatsapp || null, phone || null, email, area || null, description || null]
      );

      providerData = newProvider.rows[0];
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Return user + provider data so frontend can store it all
    res.status(201).json({
      message: 'Account created successfully',
      token,
      user: {
        ...user,
        ...(providerData && {
          provider_id: providerData.id,
          business_name: providerData.business_name,
          category: providerData.category,
          whatsapp: providerData.whatsapp,
          phone: providerData.phone,
          area: providerData.area,
          description: providerData.description
        })
      }
    });

  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// ── LOGIN ──
const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Check if user exists
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1', [email]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const user = result.rows[0];

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // If provider, fetch their provider record too
    let providerData = null;
    if (user.role === 'provider') {
      const providerResult = await pool.query(
        'SELECT * FROM providers WHERE user_id = $1', [user.id]
      );
      if (providerResult.rows.length > 0) {
        providerData = providerResult.rows[0];
      }
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        role: user.role,
        ...(providerData && {
          provider_id: providerData.id,
          business_name: providerData.business_name,
          category: providerData.category,
          whatsapp: providerData.whatsapp,
          phone: providerData.phone,
          area: providerData.area,
          description: providerData.description,
          avg_rating: providerData.avg_rating,
          review_count: providerData.review_count
        })
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
};

module.exports = { register, login };