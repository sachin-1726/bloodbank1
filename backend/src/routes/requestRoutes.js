const express = require("express");
const router = express.Router();

const {
  createRequest,
  getAllRequests,
  getRequestById,
  updateRequestStatus,
  deleteRequest,
} = require("../controllers/requestController");

const { protect } = require("../middleware/authMiddleware");

const {
  validate,
  bloodRequestRules,
  requestStatusRules,
  mongoIdRule,
} = require("../middleware/validateMiddleware");

// Public routes
router.post("/", bloodRequestRules, validate, createRequest);
router.get("/:id", mongoIdRule, validate, getRequestById);

// Protected routes (admin only)
router.get("/", protect, getAllRequests);
router.put("/:id/status", protect, requestStatusRules, validate, updateRequestStatus);
router.delete("/:id", protect, mongoIdRule, validate, deleteRequest);

module.exports = router;
