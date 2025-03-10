const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Fetch quiz history for a specific user
router.get("/:username", async (req, res) => {
    const { username } = req.params;

    if (!username) {
        return res.status(400).json({ error: "Username is required" });
    }

    try {
        const [results] = await db.query(
            "SELECT id, username, category, score, date FROM history WHERE username = ? ORDER BY date DESC",
            [username]
        );

        if (results.length === 0) {
            return res.status(404).json({ message: "No history found for this user" });
        }

        res.json(results);
    } catch (error) {
        console.error("Error fetching history:", error);
        res.status(500).json({ error: "Server error" });
    }
});

// Store quiz result
router.post("/", async (req, res) => {
    const { username, category, score } = req.body;

    // Validate inputs
    if (!username || !category || score === undefined) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    try {
        const [result] = await db.query(
            "INSERT INTO history (username, category, score, date) VALUES (?, ?, ?, NOW())",
            [username, category, score]
        );

        if (result.affectedRows > 0) {
            res.status(201).json({ message: "History saved successfully" });
        } else {
            res.status(500).json({ error: "Failed to save history" });
        }
    } catch (error) {
        console.error("Error saving history:", error);
        res.status(500).json({ error: "Server error" });
    }
});

module.exports = router;
