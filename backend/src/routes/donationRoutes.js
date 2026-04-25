const express = require("express");
const router  = express.Router();
const {
  donorLogin,
  scheduleDonation,
  completeDonation,
  cancelDonation,
  getAllDonations,
  getDonorHistory,
} = require("../controllers/donationController");
const { protect } = require("../middleware/authMiddleware");

// Public (donor-facing)
router.post("/login",      donorLogin);
router.post("/schedule",   scheduleDonation);
router.put("/:id/cancel",  cancelDonation);
router.get("/donor/:donorId", getDonorHistory);

// Admin only
router.get("/",             protect, getAllDonations);
router.put("/:id/complete", protect, completeDonation);

module.exports = router;