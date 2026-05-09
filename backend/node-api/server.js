const express = require('express');
const { Pool } = require('pg');
const redis = require('redis');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// PostgreSQL setup
const pool = new Pool({
  user: process.env.POSTGRES_USER || 'admin',
  host: process.env.POSTGRES_HOST || 'localhost',
  database: process.env.POSTGRES_DB || 'learning_platform',
  password: process.env.POSTGRES_PASSWORD || 'password',
  port: process.env.POSTGRES_PORT || 5432,
});

// Redis setup
const redisClient = redis.createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379'
});

redisClient.on('error', (err) => console.log('Redis Client Error', err));

// Middleware
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  // Dummy validation for structural purposes
  req.user = { id: 1, role: 'student' };
  next();
};

// Routes
app.get('/api/health', async (req, res) => {
  try {
    const dbRes = await pool.query('SELECT NOW()');
    res.json({ status: 'ok', db_time: dbRes.rows[0].now });
  } catch (err) {
    res.status(500).json({ error: 'Database connection failed' });
  }
});

app.get('/api/modules/:id', async (req, res) => {
  const { id } = req.params;
  try {
    // Check Cache
    if (!redisClient.isOpen) await redisClient.connect();
    const cachedModule = await redisClient.get(`module:${id}`);
    if (cachedModule) {
      return res.json({ source: 'cache', data: JSON.parse(cachedModule) });
    }

    // Mock DB fetch
    const mockModuleData = { id, title: 'Sample Module', content: 'This is educational content.' };

    // Set Cache
    await redisClient.setEx(`module:${id}`, 3600, JSON.stringify(mockModuleData));

    res.json({ source: 'database', data: mockModuleData });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Node Express API running on port ${PORT}`));
