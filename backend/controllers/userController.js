// controllers/userController.js

const User = require("../models/userModel");
const bcrypt = require("bcrypt")
const jwt = require('jsonwebtoken')

// Ensure environment variables are loaded in server.js
const JWT_SECRET = process.env.JWT_SECRET; 

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const person = await User.findOne({ email });

    if (!person) {
      //Ensure res.status is called before .json
      return res.status(400).json({ message: "User not found" });
    }

    if (!(await bcrypt.compare(password, person.password))) {
      return res.status(400).json({ message: "Incorrect password" });
    } else {
      //Use the JWT_SECRET from .env
      const token = jwt.sign(
        { userId: person._id, email: person.email },
        JWT_SECRET,
        { expiresIn: '1h' }
      );
      
      console.log("User logged in:", email);
      // 💡 FIX: Correct JSON response structure
      return res.status(200).json({ 
        message: "Login Successful", 
        token: token,
        // Optional: Send back minimal user info
        user: { id: person._id, email: person.email, name: person.name }
      });
    }
    // Remove unreachable code (the last console.log and res.status)
    // console.log("User logged in:", email);
    // res.status(200).json("Login Successful"); 

  } catch (err) {
    console.error("Error during login:", err);
    res.status(500).json({ message: "Error during login" });
  }
};

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    // 💡 Improvement: use a promise-based hash for clarity
    const saltRounds = 10;
    const hashpswd = await bcrypt.hash(password, saltRounds);

    if (await User.findOne({ email })) {
      return res.status(400).json({ message: "Email already in use." });
    }
    const user = new User({ name, email, password: hashpswd });
    await user.save();
    console.log("User added:", email); // Log email instead of full body
    res.status(201).json({ message: "User added successfully" });
  } catch (err) {
    console.error("Error saving user: ", err);
    res.status(500).json({ message: "Error saving user" });
  }
};

module.exports = {
  signup,
  login,
};