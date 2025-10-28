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
  }
});

module.exports=mongoose.model("Product",productSchema);
