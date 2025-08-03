// Simple Express API to connect to MySQL

const express = require('express');
const mysql = require('mysql2');

const app = express();
const port = 3000;

// MySQL connection config
const connection = mysql.createConnection({
  host: '193.203.184.6',
  user: 'u547203012_alagarusr',
  password: 'Yayaya@143', // Change to your MySQL password
  database: 'u547203012_alagardb'  // Change to your database name
});

// Test connection
connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL database.');
});

// Simple GET endpoint
app.get('/api/data', (req, res) => {
  connection.query('SELECT * FROM Balance_Sheet', (err, results) => {
    if (err) {
      res.status(500).json({ error: 'Database query failed' });
      return;
    }
    res.json(results);
  });
});

app.listen(port, () => {
  console.log(`API server running at http://localhost:${port}`);
});