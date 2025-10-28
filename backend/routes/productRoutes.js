const express = require("express");
const productRoutes = express.Router();
const productController = require("../controllers/productController");

productRoutes.post("/addproducts", productController.addProduct);

productRoutes.get("/getproducts",productController.getAllProducts)
productRoutes.get("/productdetails/:id",productController.productDetails)

module.exports = productRoutes;
