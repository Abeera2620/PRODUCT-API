// routes/productRoutes.js
// ─────────────────────────────────────────────────────────────
//  All CRUD routes for the Product resource
//
//  Base path (mounted in server.js): /api/products
//
//  GET    /api/products          → getAllProducts
//  GET    /api/products/:id      → getProductById
//  POST   /api/products          → createProduct
//  PUT    /api/products/:id      → updateProduct
//  DELETE /api/products/:id      → deleteProduct
// ─────────────────────────────────────────────────────────────

const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Product = require("../models/Product");

// ─── Helper ────────────────────────────────────────────────
// Validates that a given string is a proper MongoDB ObjectId.
// Returns true / false.
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// ─── GET /api/products ─────────────────────────────────────
// Retrieve all products from the database.
// Supports optional ?category= query parameter for filtering.
// Returns: 200 OK  |  500 Server Error
router.get("/", async (req, res, next) => {
  try {
    // Build a dynamic filter object
    const filter = {};

    // If ?category=Electronics is passed, filter by category (case-insensitive)
    if (req.query.category) {
      filter.category = { $regex: req.query.category, $options: "i" };
    }

    // Fetch all matching products, newest first
    const products = await Product.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    // Pass error to global error handler
    next(error);
  }
});

// ─── GET /api/products/:id ─────────────────────────────────
// Retrieve a single product by its MongoDB ObjectId.
// Returns: 200 OK  |  400 Bad ID  |  404 Not Found  |  500 Server Error
router.get("/:id", async (req, res, next) => {
  try {
    // Validate the ID format before hitting the database
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID format",
      });
    }

    const product = await Product.findById(req.params.id);

    // If no document was found, return a clear 404
    if (!product) {
      return res.status(404).json({
        success: false,
        message: `No product found with ID: ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
});

// ─── POST /api/products ────────────────────────────────────
// Create a new product.
// Body (JSON): { "name": "...", "price": 99.99, "category": "..." }
// Returns: 201 Created  |  400 Validation Error  |  500 Server Error
router.post("/", async (req, res, next) => {
  try {
    // Destructure only the fields we accept (prevent mass-assignment)
    const { name, price, category } = req.body;

    // Create and save the new product
    // Mongoose will run schema validations automatically
    const product = await Product.create({ name, price, category });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    next(error);
  }
});

// ─── PUT /api/products/:id ─────────────────────────────────
// Update an existing product by ID.
// Body (JSON): any combination of { name, price, category }
// Returns: 200 OK  |  400 Bad ID / Validation  |  404 Not Found  |  500 Server Error
router.put("/:id", async (req, res, next) => {
  try {
    // Validate ID format
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID format",
      });
    }

    // Only allow updating these fields
    const { name, price, category } = req.body;
    const updates = {};
    if (name !== undefined) updates.name = name;
    if (price !== undefined) updates.price = price;
    if (category !== undefined) updates.category = category;

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,           // Return the updated document
        runValidators: true, // Re-run schema validators on update
      }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `No product found with ID: ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    next(error);
  }
});

// ─── DELETE /api/products/:id ──────────────────────────────
// Delete a product by ID.
// Returns: 200 OK  |  400 Bad ID  |  404 Not Found  |  500 Server Error
router.delete("/:id", async (req, res, next) => {
  try {
    // Validate ID format
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID format",
      });
    }

    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `No product found with ID: ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      data: product,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
