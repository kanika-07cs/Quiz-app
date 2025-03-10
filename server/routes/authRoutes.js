const express = require('express');
const mysql = require('mysql2');
const router = express.Router();

// MySQL Connection
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'arun@2006',
    database: 'quiz_app'
});

// Login Route
router.post('/login', (req, res) => {
    const { username, password } = req.body;

    // Check credentials
    connection.query(
        'SELECT * FROM users WHERE username = ? AND password = ?',
        [username, password],
        (err, results) => {
            if (err) {
                console.error('Database error:', err);
                return res.status(500).json({ message: 'Database error' });
            }
            if (results.length > 0) {
                res.json({ message: 'Login successful', role: results[0].role });
            } else {
                res.status(401).json({ message: 'Invalid credentials' });
            }
        }
    );
});

module.exports = router;