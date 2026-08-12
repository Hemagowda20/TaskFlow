const express = require("express");

const {
  register,
  login,
  getMe,
  updateProfile,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();


// Register
router.post(
  "/register",
  register
);


// Login
router.post(
  "/login",
  login
);


// Get current user
router.get(
  "/me",
  protect,
  getMe
);


// Update profile
router.put(
  "/profile",
  protect,
  updateProfile
);


module.exports = router;