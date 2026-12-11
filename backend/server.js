
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const foodRoutes = require("./routes/foodRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
const frontendBuildPath = path.join(__dirname, "..", "frontend", "dist");

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(frontendBuildPath));

// Show incoming requests in terminal
app.use((req, res, next) => {
  console.log("Request received:", req.method, req.url);
  next();
});

// Food routes
app.use("/api/foods", foodRoutes);

// Authentication routes
app.use("/api/auth", authRoutes);

// MongoDB test route
app.get("/api/test", (req, res) => {
  res.json({
    message: "FoodDelivery API is working!",
    database:
      mongoose.connection.readyState === 1
        ? "Connected"
        : "Not connected",
  });
});

app.use("/api", (req, res) => {
  res.status(404).json({ message: "API route not found" });
});

// Serve the frontend for client-side routes such as /login and /cart.
app.use((req, res, next) => {
  if (req.method !== "GET") {
    return next();
  }

  res.sendFile(path.join(frontendBuildPath, "index.html"), (error) => {
    if (error) {
      next(error);
    }
  });
});

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
    console.log("Database name:", mongoose.connection.name);
  })
  .catch((error) => {
  console.log("MongoDB connection failed:");
  console.log(error);
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
