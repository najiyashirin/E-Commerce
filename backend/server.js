require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const mongoose = require('mongoose');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('uploads')); // Serve static files from 'uploads' directory

// Database Connection
mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB connected successfully!"))
    .catch(err => console.error("MongoDB connection error:", err));


// Router Imports
const userRouter = require("./routes/userRoutes");
const productRouter = require("./routes/productRoutes");


app.use("/users", userRouter);    
app.use("/products", productRouter); 

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
