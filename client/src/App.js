import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    yesterdaysAchievements: "",
    todaysPlan: "",
    yesterdaysTicketIds: "",
    todaysTicketIds: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3001/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        alert("Data submitted successfully!");
        setFormData({
          name: "",
          yesterdaysAchievements: "",
          todaysPlan: "",
          yesterdaysTicketIds: "",
          todaysTicketIds: "",
        });
      } else {
        alert("Failed to submit data.");
      }
    } catch (error) {
      console.error("Error submitting data:", error);
      alert("An error occurred.");
    }
  };

  return (
    <div className="App">
      <h1>Capacity Tracker</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Your Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </div>
        <div>
          <label>Yesterday's Achievements:</label>
          <textarea
            name="yesterdaysAchievements"
            value={formData.yesterdaysAchievements}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Today's Plan:</label>
          <textarea
            name="todaysPlan"
            value={formData.todaysPlan}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Yesterday's Ticket IDs:</label>
          <input
            type="text"
            name="yesterdaysTicketIds"
            value={formData.yesterdaysTicketIds}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Today's Ticket IDs:</label>
          <input
            type="text"
            name="todaysTicketIds"
            value={formData.todaysTicketIds}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
