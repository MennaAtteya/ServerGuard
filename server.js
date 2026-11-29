const express = require("express");
const Database = require("better-sqlite3");

const app = express();
const PORT = 3000;

// Connect to SQLite database
const db = new Database("serverguard.db");

// Home route
app.get("/", (req, res) => {
    res.send("ServerGuard API is running!");
});

// Get system reports
app.get("/api/reports", (req, res) => {
    try {
        const reports = db.prepare(`
            SELECT * FROM system_reports
            ORDER BY id DESC
            LIMIT 10
        `).all();

        res.json(reports);

    } catch (error) {
        res.status(500).json({
            error: "Failed to retrieve reports"
        });
    }
});

app.listen(PORT, () => {
    console.log(`ServerGuard running on http://localhost:${PORT}`);
});
