const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'agro_x_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test DB Connection
app.get('/api/health', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS result');
    res.json({ status: 'connected', engine: 'MySQL 8.x (InnoDB)' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Stored Procedure: CALL GetFarmerReport(id)
app.get('/api/reports/farmer/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('CALL GetFarmerReport(?)', [req.params.id]);
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Trigger test: Update harvest date (triggers trg_update_harvest_status)
app.put('/api/farm-crops/:id/harvest', async (req, res) => {
  try {
    const { harvest_date } = req.body;
    await pool.query('UPDATE farm_crops SET harvest_date = ? WHERE farm_crop_id = ?', [harvest_date, req.params.id]);
    const [rows] = await pool.query('SELECT * FROM farm_crops WHERE farm_crop_id = ?', [req.params.id]);
    res.json({ success: true, record: rows[0], triggerMessage: 'Status automatically updated to Harvested' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fetch all 7 Tables
app.get('/api/tables/:tableName', async (req, res) => {
  const allowed = ['farmers', 'farmer_profiles', 'farms', 'crops', 'farm_crops', 'recommendations', 'crop_prices'];
  if (!allowed.includes(req.params.tableName)) {
    return res.status(400).json({ error: 'Invalid table name' });
  }
  try {
    const [rows] = await pool.query(`SELECT * FROM ${req.params.tableName}`);
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`AGRO-X Backend running on port ${PORT}`));
