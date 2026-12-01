
const express = require("express");
const Database = require("better-sqlite3");

const app = express();
const PORT = 3000;

// Connect to SQLite database
let db;
try {
    db = new Database("serverguard.db");
} catch (error) {
    console.error("Failed to connect to the SQLite database:", error);
    process.exit(1);
}

// Home route
app.get("/", (req, res) => {
    res.send("ServerGuard API is running!");
});

// Get latest 10 system reports
app.get("/api/reports", (req, res) => {
    try {
        const reports = db.prepare(`
            SELECT * FROM system_reports
            ORDER BY id DESC
            LIMIT 10
        `).all();

        res.json(reports);
    } catch (error) {
        console.error("Failed to retrieve latest reports:", error);
        res.status(500).json({
            error: "Failed to retrieve reports"
        });
    }
});

// Get all system reports
app.get("/api/reports/all", (req, res) => {
    try {
        const reports = db.prepare(`
            SELECT * FROM system_reports
            ORDER BY id DESC
        `).all();

        res.json(reports);
    } catch (error) {
        console.error("Failed to retrieve all reports:", error);
        res.status(500).json({
            error: "Failed to retrieve all reports"
        });
    }
});

// Start server
const server = app.listen(PORT, () => {
    console.log(`ServerGuard running on http://localhost:${PORT}`);
});

server.on("error", (error) => {
    console.error("Failed to start the ServerGuard server:", error);
    try {
        db.close();
    } catch (closeError) {
        console.error("Failed to close the SQLite database after startup error:", closeError);
    }
    process.exit(1);
});
