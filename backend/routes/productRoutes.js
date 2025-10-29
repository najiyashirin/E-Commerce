// E-COMMERCE/backend/routes/productRoutes.js

const express = require("express");
const upload = require('../middleware/uploadImages');

const productRoutes = express.Router();
const productController = require("../controllers/productController");

// 🔑 IMPORT the JWT protection middleware
const { protect } = require('../middleware/authMiddleware'); // Adjust path if needed



productRoutes.post('/addProduct', upload.single('image'), productController.addProduct);


productRoutes.get("/getproducts", productController.getAllProducts)
productRoutes.get("/productdetails/:id", productController.productDetails)

module.exports = productRoutes;