const Products = require("../models/productModel");

const addProduct = async (req, res) => {
  try {
    const { productName, productPrice, productStock, productCategory } =
      req.body;
    const product = new Products({
      productName,
      productPrice,
      productStock,
      productCategory,
      image:req.file.path
    });
    await product.save();
    console.log("Product Added");
    res.status(201).send("Product added successfully");
  } catch (err) {
    console.error("Error saving products", err);
    res.status(500).send("Error saving products");
  }
};

const getAllProducts = async (req, res) => {
  try {
    const products = await Products.find();
    res.status(200).json(products);
  } catch(error) {
    res.status(400).json(error.message);
  }
};

const productDetails = async (req, res) => {
  try{
  const productId = req.params.id;
  const productDetails = await Products.find({ __id: productId });
  res.status(200).json(productDetails)
  }catch(error){
    res.status(400).json(error.message)
  }
};

module.exports = {
  addProduct,
  getAllProducts,
  productDetails
};
