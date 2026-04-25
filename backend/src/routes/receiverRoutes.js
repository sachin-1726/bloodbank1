const express = require("express");
const router  = express.Router();
const {
  createRequest,
  trackRequest,
  getAllRequests,
  updateStatus,
  getById,
} = require("../controllers/receiverController");
const { protect } = require("../middleware/authMiddleware");

// Public (receiver-facing)
router.post("/request", createRequest);
router.get("/track",    trackRequest);

// Admin only
router.get("/",         protect, getAllRequests);
router.get("/:id",      protect, getById);
router.put("/:id/status", protect, updateStatus);

module.exports = router;