const express = require("express");
const router = express.Router();
const {
  signup,
  login,
  getProfile,
  refreshToken,
  logout,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

// Public routes
router.post("/signup", signup);
router.post("/login", login);
router.post("/refresh-token", refreshToken);

// Protected routes (require valid access token)
router.get("/profile", protect, getProfile);
router.post("/logout", protect, logout);

module.exports = router;
