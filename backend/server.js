const express = require('express');
const cors = require('cors');
require('dotenv').config();
require('./config/db'); // test DB connection on startup

const app = express();

// Middleware
app.use(cors({
  origin: [
    'https://francis-martins.github.io',
    'https://futo-services.vercel.app',
    'https://futo-services.onrender.com',
    'http://localhost:3000',
    'http://localhost:5500',
    'http://127.0.0.1:5500',
    'http://127.0.0.1:5501'
  ],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes (we'll add these one by one)
app.use('/api/auth',      require('./routes/auth'))
app.use('/api/providers', require('./routes/providers'));
app.use('/api/search',    require('./routes/search'));
app.use('/api/reviews',   require('./routes/reviews'));
app.use('/api/services', require('./routes/services'));
app.use('/api/gallery', require('./routes/gallery'));


// Health check
app.get('/', (req, res) => {
  res.json({ message: '🌿 FUTO Services API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});