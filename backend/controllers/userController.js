const User = require("../models/userModel");
const bcrypt = require("bcrypt")
const jwt=require('jsonwebtoken')

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const person = await User.findOne({ email });
    if (!person) {
      return res.send(400).json("User not found");
    }
    if (!(await bcrypt.compare(password, person.password))) {
      return res.status(400).json("Incorrect password");
    }else{
      const token=jwt.sign(
        {userId: person._id, email:person.email},
        'secret key',
        {expiresIn: '1h'}
      )
    console.log("User logged in:", email);
    res.status(200).json("Login Successful",token);
  }
    console.log("User logged in:", email);
    res.status(200).json("Login Successful");
  } catch (err) {
    console.error("Error during login:", err);
    res.status(500).json("Error during login");
  }
};

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashpswd= await bcrypt.hash(password,10)
    if (await User.findOne({ email })) {
      return res.status(400).json("Email already in use.");
    }
    const user = new User({ name, email, password:hashpswd });
    await user.save();
    console.log("User added:", req.body);
    res.status(201).json("User added successfully");
  } catch (err) {
    console.error("Error saving user: ", err);
    res.status(500).json("Error saving user");
  }
};

module.exports = {
  signup,
  login,
};
