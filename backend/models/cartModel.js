const mongoose = require("mongoose");

const cartschema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    products: [
        {   
            productName: {
                type: String,
                required: true
            },
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: true
            },
            quantity: {
                type: Number,
                default: 1
            },
            price: {
                type: Number,
                required: true
            },
            image: {
                type: String,
                required: true
            },
            totalprice: {
                type: Number,
                required: true  
            }  
        }
    ]
}, { timestamps: true });

module.exports=mongoose.model("Cart", cartschema);