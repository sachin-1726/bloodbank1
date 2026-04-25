const express = require("express");
const router = express.Router();

const {
  getBloodAvailability,
  updateBloodStock,
  findDonorsByBloodGroup,
} = require("../controllers/bloodController");

const { protect } = require("../middleware/authMiddleware");

// Public routes
router.get("/availability", getBloodAvailability);
router.get("/donors", findDonorsByBloodGroup);

// Protected routes (admin only)
router.put("/stock/:group", protect, updateBloodStock);

module.exports = router;
