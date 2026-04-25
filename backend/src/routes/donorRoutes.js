const express = require("express");
const router = express.Router();

const {
  registerDonor,
  getAllDonors,
  getDonorById,
  updateDonor,
  deleteDonor,
} = require("../controllers/donorController");

const { protect } = require("../middleware/authMiddleware");

const {
  validate,
  donorRegisterRules,
  donorUpdateRules,
  mongoIdRule,
} = require("../middleware/validateMiddleware");

// Public routes
router.post("/register", donorRegisterRules, validate, registerDonor);
router.get("/", getAllDonors);
router.get("/:id", mongoIdRule, validate, getDonorById);

// Protected routes (admin only)
router.put("/:id", protect, donorUpdateRules, validate, updateDonor);
router.delete("/:id", protect, mongoIdRule, validate, deleteDonor);

module.exports = router;
