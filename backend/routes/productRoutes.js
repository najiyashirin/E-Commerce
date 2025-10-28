// E-COMMERCE/backend/routes/productRoutes.js

const express = require("express");
const productRoutes = express.Router();
const productController = require("../controllers/productController");

// 🔑 IMPORT the JWT protection middleware
const { protect } = require('../middleware/authMiddleware'); // Adjust path if needed

// 1. PROTECTED ROUTE: Requires a valid JWT
// The 'protect' function runs first to verify the token.
productRoutes.post("/addproducts", protect, productController.addProduct); 

// 2. PUBLIC ROUTES: Accessible to everyone
productRoutes.get("/getproducts", productController.getAllProducts)
productRoutes.get("/productdetails/:id", productController.productDetails)

module.exports = productRoutes;