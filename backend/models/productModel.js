// models/productModel.js

const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: true,
    trim: true,
  },
  productPrice: {
    type: String,
    required: true,
  },
  productStock: {
    type: String,
    required: true,
  },
  productCategory:{
    type:String,
  },
  image: {
    type: String,
  },
  // 🔑 NEW FIELD: Link the product to the user who created it
  // user: {
  //   type: mongoose.Schema.Types.ObjectId,
  //   required: true, // Only logged-in users can add products
  //   ref: 'User',    // References the 'User' model
  // },
},
// Optional: Add timestamps for auditing (when the product was created/updated)
{
    timestamps: true,
});

module.exports=mongoose.model("Product",productSchema);