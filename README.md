# Capacity Tracker

Capacity Tracker is a web application designed to help development teams log and track their daily achievements and plans. The app features a React-based frontend, a Node.js backend, and SQLite for data persistence.

## Features

- **Daily Logging**: Submit achievements, plans, and ticket IDs for tracking.
- **Data Storage**: All data is stored in a local SQLite database.
- **APIs**: RESTful APIs for submitting, retrieving, and deleting logs.
- **Modern UI**: A sleek and responsive user interface built with React.

## Project Structure

```
Capacity Tracker/
├── client/          # React frontend
├── src/             # Node.js backend
│   ├── database.js  # SQLite database setup
│   ├── index.js     # Express server and APIs
├── capacity_tracker.db # SQLite database file
├── package.json     # Backend dependencies
└── README.md        # Project documentation
```

## Setup Instructions

1. **Clone the Repository**:

   ```bash
   git clone https://github.com/VenkatManchikalapudi/Capacity-Tracker.git
   cd Capacity-Tracker
   ```

2. **Install Backend Dependencies**:

   ```bash
   npm install
   ```

3. **Start the Backend Server**:

   ```bash
   node src/index.js
   ```

4. **Install Frontend Dependencies**:

   ```bash
   cd client
   npm install
   ```

5. **Start the Frontend**:

   ```bash
   npm start
   ```

6. **Access the App**:
   Open your browser and navigate to `http://localhost:3000`.

## API Endpoints

- **POST /submit**: Submit a new log entry.
- **GET /logs**: Retrieve all log entries.
- **DELETE /logs/:id**: Delete a log entry by ID.

## Flow Diagram

Below is the flow diagram for the Capacity Tracker application:

```mermaid
graph TD
    A[User] -->|Submits Form| B[React Frontend]
    B -->|Sends Data| C[Node.js Backend]
    C -->|Stores Data| D[SQLite Database]
    D -->|Fetches Data| C
    C -->|Returns Data| B
    B -->|Displays Data| A
```

## License

This project is licensed under the MIT License.

## Frontend Screenshot

Below is a screenshot of the frontend interface of the Capacity Tracker application:

![Frontend Screenshot](./client/public/frontend-screenshot.png)

Ensure the image file `frontend-screenshot.png` is placed in the `client/public` directory for the link to work.
