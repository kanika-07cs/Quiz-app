const express = require('express');
const mysql = require('mysql2/promise'); // ✅ Use `mysql2/promise` for async queries
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(cors());

// ✅ Create MySQL Connection Pool (Better for handling multiple queries)
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'arun@2006',
    database: 'quiz_app',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// ✅ Check Database Connection
db.getConnection()
    .then(() => console.log('✅ Connected to MySQL database'))
    .catch(err => console.error('❌ Database connection failed:', err.stack));

// ✅ Use authRoutes for authentication endpoints
app.use('/api', authRoutes);


// ✅ Fetch quiz history for a specific user
app.get("/api/history/:username", async (req, res) => {
    const { username } = req.params;
    const { role } = req.query; // Get role from query parameters

    if (!username) {
        return res.status(400).json({ error: "Username is required" });
    }

    try {
        let results;

        if (role === "admin") {
            // ✅ Admin fetches any user's history
            [results] = await db.query(
                "SELECT id, username, category, score, date FROM history WHERE username = ? ORDER BY date DESC",
                [username]
            );
        } else {
            // ✅ User fetches their own history (extra check if needed)
            [results] = await db.query(
                "SELECT id, username, category, score, date FROM history WHERE username = ? ORDER BY date DESC",
                [username]
            );
        }

        if (results.length === 0) {
            return res.status(404).json({ message: "No history found for this user" });
        }

        res.json(results);
    } catch (error) {
        console.error("❌ Error fetching history:", error);
        res.status(500).json({ error: "Server error" });
    }
});


// ✅ Store quiz result in the database
app.post("/api/history", async (req, res) => {
    const { username, category, score } = req.body;

    if (!username || !category || score === undefined) {
        return res.status(400).json({ error: "Username, category, and score are required" });
    }

    try {
        // ✅ Insert quiz result into the history table
        await db.query(
            "INSERT INTO history (username, category, score, date) VALUES (?, ?, ?, NOW())",
            [username, category, score]
        );

        res.json({ message: "Quiz result stored successfully" });
    } catch (error) {
        console.error("❌ Error saving quiz result:", error);
        res.status(500).json({ error: "Failed to store quiz result" });
    }
});

app.get("/api/history", async (req, res) => {
    try {
        const [results] = await db.query(
            "SELECT id, username, category, score, date FROM history ORDER BY date DESC"
        );

        if (results.length === 0) {
            return res.status(404).json({ message: "No history found" });
        }

        res.json(results);
    } catch (error) {
        console.error("❌ Error fetching history:", error);
        res.status(500).json({ error: "Server error" });
    }
});

app.delete("/api/history/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const [result] = await db.query("DELETE FROM history WHERE id = ?", [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "History entry not found" });
        }

        res.json({ message: "History entry deleted successfully" });
    } catch (error) {
        console.error("❌ Error deleting history:", error);
        res.status(500).json({ error: "Server error" });
    }
});

app.put("/api/history/:id", async (req, res) => {
    const { id } = req.params;
    const { category, score } = req.body;

    try {
        const [result] = await db.query(
            "UPDATE history SET category = ?, score = ? WHERE id = ?",
            [category, score, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "History entry not found" });
        }

        res.json({ message: "History entry updated successfully" });
    } catch (error) {
        console.error("❌ Error updating history:", error);
        res.status(500).json({ error: "Server error" });
    }
});


// ✅ Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
