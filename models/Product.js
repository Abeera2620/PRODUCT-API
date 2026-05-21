// models/Product.js
// ─────────────────────────────────────────────────────────────
//  Mongoose schema & model for the Product resource
// ─────────────────────────────────────────────────────────────

const mongoose = require("mongoose");

// Define the shape of a Product document in MongoDB
const productSchema = new mongoose.Schema(
  {
    // Product name — required string, trimmed of whitespace
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: [100, "Product name cannot exceed 100 characters"],
    },

    // Product price — required positive number
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price cannot be negative"],
    },

    // Product category — required string, trimmed
    category: {
      type: String,
      required: [true, "Product category is required"],
      trim: true,
      maxlength: [50, "Category name cannot exceed 50 characters"],
    },
  },
  {
    // Automatically add createdAt and updatedAt timestamp fields
    timestamps: true,
  }
);

// Export the model; Mongoose will create a "products" collection in MongoDB
module.exports = mongoose.model("Product", productSchema);
