const { body, param, query, validationResult } = require("express-validator");
const { errorResponse } = require("../utils/apiResponse");

/**
 * Run after validation chains — returns 400 if any errors exist
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map((e) => e.msg);
    return errorResponse(res, 400, "Validation failed", messages);
  }
  next();
};

// ── Donor validators ────────────────────────────────────────────────────────
const donorRegisterRules = [
  body("name").trim().notEmpty().withMessage("Name is required").isLength({ min: 2, max: 100 }).withMessage("Name must be 2–100 characters"),
  body("phone").trim().notEmpty().withMessage("Phone is required").matches(/^[6-9]\d{9}$/).withMessage("Enter a valid 10-digit phone number"),
  body("email").optional().isEmail().withMessage("Enter a valid email").normalizeEmail(),
  body("bloodGroup").notEmpty().withMessage("Blood group is required").isIn(["A+","A-","B+","B-","AB+","AB-","O+","O-"]).withMessage("Invalid blood group"),
  body("age").notEmpty().withMessage("Age is required").isInt({ min: 18, max: 65 }).withMessage("Age must be between 18 and 65"),
  body("city").trim().notEmpty().withMessage("City is required"),
  body("lastDonationDate").optional().isISO8601().withMessage("Invalid date format"),
];

const donorUpdateRules = [
  param("id").isMongoId().withMessage("Invalid donor ID"),
  body("name").optional().trim().isLength({ min: 2, max: 100 }).withMessage("Name must be 2–100 characters"),
  body("phone").optional().matches(/^[6-9]\d{9}$/).withMessage("Enter a valid 10-digit phone number"),
  body("email").optional().isEmail().withMessage("Enter a valid email").normalizeEmail(),
  body("bloodGroup").optional().isIn(["A+","A-","B+","B-","AB+","AB-","O+","O-"]).withMessage("Invalid blood group"),
  body("age").optional().isInt({ min: 18, max: 65 }).withMessage("Age must be between 18 and 65"),
  body("availability").optional().isBoolean().withMessage("Availability must be true or false"),
];

// ── Blood request validators ─────────────────────────────────────────────────
const bloodRequestRules = [
  body("patientName").trim().notEmpty().withMessage("Patient name is required").isLength({ min: 2, max: 100 }).withMessage("Name must be 2–100 characters"),
  body("hospital").trim().notEmpty().withMessage("Hospital name is required"),
  body("bloodGroup").notEmpty().withMessage("Blood group is required").isIn(["A+","A-","B+","B-","AB+","AB-","O+","O-"]).withMessage("Invalid blood group"),
  body("units").notEmpty().withMessage("Units are required").isInt({ min: 1, max: 10 }).withMessage("Units must be between 1 and 10"),
  body("city").trim().notEmpty().withMessage("City is required"),
  body("contactNumber").trim().notEmpty().withMessage("Contact number is required").matches(/^[6-9]\d{9}$/).withMessage("Enter a valid 10-digit phone number"),
  body("urgency").optional().isIn(["low","medium","high","critical"]).withMessage("Invalid urgency level"),
];

const requestStatusRules = [
  param("id").isMongoId().withMessage("Invalid request ID"),
  body("status").notEmpty().withMessage("Status is required").isIn(["pending","approved","fulfilled","rejected"]).withMessage("Invalid status value"),
];

// ── Admin validators ─────────────────────────────────────────────────────────
const adminLoginRules = [
  body("email").trim().notEmpty().withMessage("Email is required").isEmail().withMessage("Enter a valid email").normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required"),
];

const mongoIdRule = [
  param("id").isMongoId().withMessage("Invalid ID format"),
];

module.exports = {
  validate,
  donorRegisterRules,
  donorUpdateRules,
  bloodRequestRules,
  requestStatusRules,
  adminLoginRules,
  mongoIdRule,
};
