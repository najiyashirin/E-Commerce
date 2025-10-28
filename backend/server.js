require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const mongoose = require('mongoose');

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB connected successfully!"))
    .catch(err => console.error("MongoDB connection error:", err));


// Router Imports
const userRouter = require("./routes/userRoutes");
const productRouter = require("./routes/productRoutes");

// API Routing Setup (Using '/api' prefix and specific resources)
app.use("/api/users", userRouter);    // Handles /api/users/login and /api/users/signup
app.use("/api/products", productRouter); // Handles /api/products/addproducts (protected)

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
