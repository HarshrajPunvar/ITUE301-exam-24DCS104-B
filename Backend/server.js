
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");
const requestLogger = require("./middleware/requestLogger");

// Start Appointment Event Listener
require("./listeners/appointmentReminder");

const app = express();

// Database Connection
connectDB();

// Global Middleware
app.use(cors());
app.use(express.json());
app.use(requestLogger);

// Authentication Routes
app.use("/api/v1/auth", require("./routes/authRoutes"));

// Doctor Routes
app.use("/api/v1/doctors", require("./routes/doctorRoutes"));

// Appointment Routes
app.use("/api/v1/appointments", require("./routes/appointmentRoutes"));

// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to MediSlot API",
    status: "Server Running",
    database: "MongoDB"
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found"
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`MediSlot Server running on port ${PORT}`);
});
