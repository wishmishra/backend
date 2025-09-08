const express = require('express');
const router = express.Router();
const authenticateToken = require("../middleware/authMiddleware");
const { addProduct, getProduct, delProduct, getProductById, updateProduct, searchProduct } = require('../controllers/productController');

// Add product - must have token
router.post('/add-product', authenticateToken, addProduct);

// Protect delete & update too (optional but recommended)
router.delete("/del-product/:id", authenticateToken, delProduct);
router.put("/update-product/:id", authenticateToken, updateProduct);

// Public routes
router.get('/get-product', getProduct);
router.get("/get-product/:id", getProductById);
router.get("/search-product/:key", searchProduct);

module.exports = router;
