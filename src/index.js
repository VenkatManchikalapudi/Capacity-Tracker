const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database
db = require("./database");

// Route to handle form submission
app.post("/submit", (req, res) => {
  const {
    name,
    yesterdaysAchievements,
    todaysPlan,
    yesterdaysTicketIds,
    todaysTicketIds,
  } = req.body;

  const insertQuery = `
    INSERT INTO capacity_logs (name, yesterdays_achievements, todays_plan, yesterdays_ticket_ids, todays_ticket_ids)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.run(
    insertQuery,
    [
      name || null,
      yesterdaysAchievements,
      todaysPlan,
      yesterdaysTicketIds,
      todaysTicketIds,
    ],
    function (err) {
      if (err) {
        console.error("Error inserting data:", err.message);
        res.status(500).send("Failed to log data.");
      } else {
        res.status(200).send("Data logged successfully.");
      }
    },
  );
});

// API to fetch all logs
app.get("/logs", (req, res) => {
  const fetchQuery = "SELECT * FROM capacity_logs ORDER BY timestamp DESC";

  db.all(fetchQuery, [], (err, rows) => {
    if (err) {
      console.error("Error fetching logs:", err.message);
      res.status(500).send("Failed to fetch logs.");
    } else {
      res.status(200).json(rows);
    }
  });
});

// API to delete a log by ID
app.delete("/logs/:id", (req, res) => {
  const deleteQuery = "DELETE FROM capacity_logs WHERE id = ?";
  const logId = req.params.id;

  db.run(deleteQuery, [logId], function (err) {
    if (err) {
      console.error("Error deleting log:", err.message);
      res.status(500).send("Failed to delete log.");
    } else if (this.changes === 0) {
      res.status(404).send("Log not found.");
    } else {
      res.status(200).send("Log deleted successfully.");
    }
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
