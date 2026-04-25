// const Admin = require("../models/Admin");
// const Donor = require("../models/Donor");
// const BloodRequest = require("../models/BloodRequest");
// const BloodStock = require("../models/BloodStock");
// const { generateToken } = require("../utils/generateToken");
// const { successResponse, errorResponse } = require("../utils/apiResponse");

// // ── POST /api/admin/login ────────────────────────────────────────────────────
// const loginAdmin = async (req, res, next) => {
//   try {
//     const { email, password } = req.body;

//     // Explicitly select password since it is excluded by default
//     const admin = await Admin.findOne({ email }).select("+password");

//     if (!admin) {
//       return errorResponse(res, 401, "Invalid email or password");
//     }

//     if (!admin.isActive) {
//       return errorResponse(res, 403, "Your account has been deactivated. Contact support.");
//     }

//     const isMatch = await admin.comparePassword(password);
//     if (!isMatch) {
//       return errorResponse(res, 401, "Invalid email or password");
//     }

//     // Update last login timestamp
//     admin.lastLogin = new Date();
//     await admin.save({ validateBeforeSave: false });

//     const token = generateToken(admin._id, admin.role);

//     return successResponse(res, 200, "Login successful", {
//       token,
//       admin: {
//         id: admin._id,
//         name: admin.name,
//         email: admin.email,
//         role: admin.role,
//         lastLogin: admin.lastLogin,
//       },
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // ── GET /api/admin/dashboard ─────────────────────────────────────────────────
// const getDashboard = async (req, res, next) => {
//   try {
//     const [
//       totalDonors,
//       availableDonors,
//       totalRequests,
//       pendingRequests,
//       approvedRequests,
//       fulfilledRequests,
//       bloodStock,
//       recentRequests,
//       recentDonors,
//     ] = await Promise.all([
//       Donor.countDocuments(),
//       Donor.countDocuments({ availability: true }),
//       BloodRequest.countDocuments(),
//       BloodRequest.countDocuments({ status: "pending" }),
//       BloodRequest.countDocuments({ status: "approved" }),
//       BloodRequest.countDocuments({ status: "fulfilled" }),
//       BloodStock.find().sort({ bloodGroup: 1 }),
//       BloodRequest.find().sort({ createdAt: -1 }).limit(5),
//       Donor.find().sort({ createdAt: -1 }).limit(5),
//     ]);

//     // Blood group breakdown for donors
//     const donorsByGroup = await Donor.aggregate([
//       { $group: { _id: "$bloodGroup", count: { $sum: 1 } } },
//       { $sort: { _id: 1 } },
//     ]);

//     return successResponse(res, 200, "Dashboard data fetched successfully", {
//       stats: {
//         totalDonors,
//         availableDonors,
//         totalRequests,
//         pendingRequests,
//         approvedRequests,
//         fulfilledRequests,
//       },
//       bloodStock,
//       donorsByGroup,
//       recentRequests,
//       recentDonors,
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // ── POST /api/admin/register  (superadmin only) ──────────────────────────────
// const registerAdmin = async (req, res, next) => {
//   try {
//     const { name, email, password, role } = req.body;

//     const exists = await Admin.findOne({ email });
//     if (exists) {
//       return errorResponse(res, 409, "An admin with this email already exists");
//     }

//     const admin = await Admin.create({ name, email, password, role: role || "admin" });

//     return successResponse(res, 201, "Admin registered successfully", {
//       admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // ── GET /api/admin/profile ───────────────────────────────────────────────────
// const getProfile = async (req, res, next) => {
//   try {
//     return successResponse(res, 200, "Profile fetched", { admin: req.admin });
//   } catch (error) {
//     next(error);
//   }
// };

// module.exports = { loginAdmin, getDashboard, registerAdmin, getProfile };





const Admin = require("../models/Admin");
const Donor = require("../models/Donor");
const BloodRequest = require("../models/BloodRequest");
const BloodStock = require("../models/BloodStock");
const DonationRecord = require("../models/DonationRecord");
const Receiver = require("../models/Receiver");
const { generateToken } = require("../utils/generateToken");
const { successResponse, errorResponse } = require("../utils/apiResponse");

// ── POST /api/admin/login ────────────────────────────────────────────────────
const loginAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Explicitly select password since it is excluded by default
    const admin = await Admin.findOne({ email }).select("+password");

    if (!admin) {
      return errorResponse(res, 401, "Invalid email or password");
    }

    if (!admin.isActive) {
      return errorResponse(res, 403, "Your account has been deactivated. Contact support.");
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return errorResponse(res, 401, "Invalid email or password");
    }

    // Update last login timestamp
    admin.lastLogin = new Date();
    await admin.save({ validateBeforeSave: false });

    const token = generateToken(admin._id, admin.role);

    return successResponse(res, 200, "Login successful", {
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        lastLogin: admin.lastLogin,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ── GET /api/admin/dashboard ─────────────────────────────────────────────────
const getDashboard = async (req, res, next) => {
  try {
    const [
      totalDonors,
      availableDonors,
      totalRequests,
      pendingRequests,
      approvedRequests,
      fulfilledRequests,
      bloodStock,
      recentRequests,
      recentDonors,
      pendingDonations,
      pendingReceivers,
    ] = await Promise.all([
      Donor.countDocuments(),
      Donor.countDocuments({ availability: true }),
      Receiver.countDocuments(),
      Receiver.countDocuments({ status: "pending" }),
      Receiver.countDocuments({ status: "approved" }),
      Receiver.countDocuments({ status: "fulfilled" }),
      BloodStock.find().sort({ bloodGroup: 1 }),
      Receiver.find({ status: "pending" }).sort({ createdAt: -1 }).limit(5),
      Donor.find().sort({ createdAt: -1 }).limit(5),
      DonationRecord.find({ status: "scheduled" })
        .populate("donor", "name phone bloodGroup")
        .sort({ scheduledDate: 1 })
        .limit(5),
      Receiver.find({ status: "pending" }).sort({ urgency: -1, createdAt: 1 }).limit(5),
    ]);

    // Blood group breakdown for donors
    const donorsByGroup = await Donor.aggregate([
      { $group: { _id: "$bloodGroup", count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    return successResponse(res, 200, "Dashboard data fetched successfully", {
      stats: {
        totalDonors,
        availableDonors,
        totalRequests,
        pendingRequests,
        approvedRequests,
        fulfilledRequests,
      },
      bloodStock,
      donorsByGroup,
      recentRequests,
      recentDonors,
      pendingDonations,
      pendingReceivers,
    });
  } catch (error) {
    next(error);
  }
};

// ── POST /api/admin/register  (superadmin only) ──────────────────────────────
const registerAdmin = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const exists = await Admin.findOne({ email });
    if (exists) {
      return errorResponse(res, 409, "An admin with this email already exists");
    }

    const admin = await Admin.create({ name, email, password, role: role || "admin" });

    return successResponse(res, 201, "Admin registered successfully", {
      admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (error) {
    next(error);
  }
};

// ── GET /api/admin/profile ───────────────────────────────────────────────────
const getProfile = async (req, res, next) => {
  try {
    return successResponse(res, 200, "Profile fetched", { admin: req.admin });
  } catch (error) {
    next(error);
  }
};

module.exports = { loginAdmin, getDashboard, registerAdmin, getProfile };