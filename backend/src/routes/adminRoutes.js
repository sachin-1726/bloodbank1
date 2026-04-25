const express = require("express");
const router = express.Router();

const {
  loginAdmin,
  getDashboard,
  registerAdmin,
  getProfile,
} = require("../controllers/adminController");

const { protect, superAdminOnly } = require("../middleware/authMiddleware");

const {
  validate,
  adminLoginRules,
} = require("../middleware/validateMiddleware");

// Public routes
router.post("/login", adminLoginRules, validate, loginAdmin);

// Protected routes
router.get("/profile", protect, getProfile);
router.get("/dashboard", protect, getDashboard);

// Superadmin only
router.post("/register", protect, superAdminOnly, registerAdmin);

module.exports = router;
