const express = require("express");
const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const router = express.Router();
// register route
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(401).json({
        message: "All field are required",
        success: false,
      });
    }
    const existUser = await User.findOne({ email });
    if (existUser) {
      return res.status(401).json({
        message: "User already exist please login",
        success: false,
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashPassword,
    });

    return res.status(200).json({
      message: "User Register Successfully",
      success: true,
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server Error From Register Route",
      success: false,
    });
  }
});

// login route

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(401).json({
        message: "All field are required",
        success: false,
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        message: "User not found",
        success: false,
      });
    }

    const matchPassword = await bcrypt.compare(password, user.password);

    if (!matchPassword) {
      return res.status(401).json({
        message: "Wrong password",
        success: false,
      });
    }

    const token = jwt.sign(
        { id: user._id }, 
        process.env.JWT_SECRET, 
        {expiresIn: "7d",}
    );

     res.cookie("token", token, {
        httpOnly: true, // js code not accessable
        secure: false, // 
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000, //7 Days
     })

    return res.status(200).json({
      message: "User login successfully",
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server Error From Get User Route",
      success: false,
    });
  }
});

// All Users Get

router.get("/all-users", async (req, res) => {
  try {
    const allUser = await User.find({}).select("-password");
    return res.status(200).json({
      message: "All Users",
      success: true,
      data: allUser,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server Error From Get All Users Route",
      success: false,
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(400).json({
        message: "User not found",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Single User",
      success: true,
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server Error From Get User Route",
      success: false,
    });
  }
});

module.exports = router;
