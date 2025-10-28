const express = require("express");
const app = express();
const cors = require("cors");

const mongoose = require('mongoose');

app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/Aesthetix");

app.use(express.json());

const userRouter = require("./routes/userRoutes");

const productRouter = require("./routes/productRoutes");

app.use("/", userRouter);

app.use("/products", productRouter);

// app.get("/", (req, res) => {
//   res.send("Welcome to the site");
// });

app.listen(7000, () => {
  console.log("Server running on 7000");
});
