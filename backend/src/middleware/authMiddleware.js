const { verifyToken } = require("../utils/generateToken");
const Admin = require("../models/Admin");
const { errorResponse } = require("../utils/apiResponse");

const protect = async (req, res, next) => {
  try {
    let token;

    // Accept token from Authorization header or cookie
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return errorResponse(res, 401, "Access denied. No token provided.");
    }

    // Verify token
    const decoded = verifyToken(token);

    // Attach admin to request
    const admin = await Admin.findById(decoded.id).select("-password");
    if (!admin) {
      return errorResponse(res, 401, "Token is invalid or admin no longer exists.");
    }

    if (!admin.isActive) {
      return errorResponse(res, 403, "Your account has been deactivated.");
    }

    req.admin = admin;
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return errorResponse(res, 401, "Invalid token.");
    }
    if (error.name === "TokenExpiredError") {
      return errorResponse(res, 401, "Token has expired. Please login again.");
    }
    return errorResponse(res, 500, "Authentication error.");
  }
};

/**
 * Restrict route to superadmin only
 */
const superAdminOnly = (req, res, next) => {
  if (req.admin?.role !== "superadmin") {
    return errorResponse(res, 403, "Access denied. Superadmin only.");
  }
  next();
};

module.exports = { protect, superAdminOnly };
