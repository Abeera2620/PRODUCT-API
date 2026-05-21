// server.js
// ─────────────────────────────────────────────────────────────
//  Entry point — Express server + MongoDB Atlas connection
// ─────────────────────────────────────────────────────────────

// Load environment variables from .env FIRST (before anything else)
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");
const errorHandler = require("./middleware/errorHandler");

// ─── App Setup ────────────────────────────────────────────
const app = express();
const PORT = process.env.PORT || 5000;

// ─── Built-in Middleware ──────────────────────────────────
// Parse incoming JSON request bodies
app.use(express.json());

// Parse URL-encoded bodies (e.g. from HTML forms)
app.use(express.urlencoded({ extended: false }));

// ─── Health-Check Route ───────────────────────────────────
// Useful for uptime monitors and quick sanity checks
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Product CRUD API is running ✅",
    version: "1.0.0",
    endpoints: {
      getAllProducts:    "GET    /api/products",
      getProductById:   "GET    /api/products/:id",
      createProduct:    "POST   /api/products",
      updateProduct:    "PUT    /api/products/:id",
      deleteProduct:    "DELETE /api/products/:id",
    },
  });
});

// ─── API Routes ───────────────────────────────────────────
// All product routes are prefixed with /api/products
app.use("/api/products", productRoutes);

// ─── 404 Handler ─────────────────────────────────────────
// Catch any request that doesn't match a defined route
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// ─── Global Error Handler ─────────────────────────────────
// Must be registered LAST — after all routes and middleware
app.use(errorHandler);

// ─── MongoDB Connection + Server Start ───────────────────
const startServer = async () => {
  try {
    // Connect to MongoDB Atlas
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`✅  MongoDB Connected: ${conn.connection.host}`);

    // Start the Express server only after DB is connected
    app.listen(PORT, () => {
      console.log(`🚀  Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
      console.log(`📡  API Base URL: http://localhost:${PORT}/api/products`);
    });
  } catch (error) {
    console.error("❌  MongoDB connection failed:", error.message);
    // Exit the process with failure so a process manager can restart it
    process.exit(1);
  }
};

startServer();
