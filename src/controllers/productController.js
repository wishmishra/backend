const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const ProductModel = require('../models/productModel'); // You need to create this
const SECRET_KEY = process.env.JWT_SECRET || "your_jwt_secret"; // Use env variable

const addProduct = async (req, res) => {
  const { name, category, prize } = req.body;
  if (!req.user || !req.user.userId) {
    return res.status(401).json({ error: "Unauthorized. Invalid token." });
  }

  if (!name || !category || !prize) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const insertId = await ProductModel.addProduct(name, category, prize);

    if (!insertId) {
      return res.status(500).json({ error: "Failed to insert product" });
    }

    res.status(201).json({
      message: "Product added successfully",
      productId: insertId
    });
  } catch (err) {
    console.error("Add product error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
const getProduct = async (req, res) => {
  try {
    const getdata = await ProductModel.getProduct();
    res.status(200).json(getdata);
  } catch (err) {
    console.error("server error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
const delProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await ProductModel.deleteById(id);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ message: "Server error while deleting product" });
  }
};
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const getdata = await ProductModel.getProductById(id);
    res.status(200).json(getdata);
  } catch (err) {
    console.error("server error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, prize } = req.body;

    // Validate input
    if (!id) return res.status(400).json({ error: "Product id is required" });
    if (!name || !category || !prize) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const updated = await ProductModel.updateProduct(id, { name, category, prize });

    if (updated.affectedRows === 0) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json({ message: "Product updated successfully" });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ error: "Server error" });
  }
};
const searchProduct = async (req, res) => {
  try {
    const key = req.params.key; // from /search-product/:key

    if (!key) {
      return res.status(400).json({ error: "Search key required" });
    }

    const result = await ProductModel.search(key);

    if (result.length === 0) {
      return res.status(404).json({ message: "No products found" });
    }

    res.json(result);
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};


module.exports = { addProduct, getProduct, delProduct, getProductById, updateProduct, searchProduct };