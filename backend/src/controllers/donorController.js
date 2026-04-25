const Donor = require("../models/Donor");
const { successResponse, errorResponse } = require("../utils/apiResponse");

// ── POST /api/donors/register ────────────────────────────────────────────────
const registerDonor = async (req, res, next) => {
  try {
    const { name, phone, email, bloodGroup, age, city, lastDonationDate, availability } = req.body;

    const donor = await Donor.create({
      name,
      phone,
      email,
      bloodGroup,
      age,
      city,
      lastDonationDate: lastDonationDate || null,
      availability: availability !== undefined ? availability : true,
    });

    return successResponse(res, 201, "Donor registered successfully", { donor });
  } catch (error) {
    next(error);
  }
};

// ── GET /api/donors ──────────────────────────────────────────────────────────
const getAllDonors = async (req, res, next) => {
  try {
    const {
      bloodGroup,
      city,
      availability,
      page = 1,
      limit = 10,
      sort = "-createdAt",
    } = req.query;

    const filter = {};
    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (city) filter.city = new RegExp(city, "i");
    if (availability !== undefined) filter.availability = availability === "true";

    const skip = (Number(page) - 1) * Number(limit);

    const [donors, total] = await Promise.all([
      Donor.find(filter).sort(sort).skip(skip).limit(Number(limit)),
      Donor.countDocuments(filter),
    ]);

    return successResponse(res, 200, "Donors fetched successfully", {
      donors,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

// ── GET /api/donors/:id ──────────────────────────────────────────────────────
const getDonorById = async (req, res, next) => {
  try {
    const donor = await Donor.findById(req.params.id);
    if (!donor) {
      return errorResponse(res, 404, "Donor not found");
    }
    return successResponse(res, 200, "Donor fetched successfully", { donor });
  } catch (error) {
    next(error);
  }
};

// ── PUT /api/donors/:id ──────────────────────────────────────────────────────
const updateDonor = async (req, res, next) => {
  try {
    const allowedFields = ["name", "phone", "email", "bloodGroup", "age", "city", "lastDonationDate", "availability"];
    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const donor = await Donor.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!donor) {
      return errorResponse(res, 404, "Donor not found");
    }

    return successResponse(res, 200, "Donor updated successfully", { donor });
  } catch (error) {
    next(error);
  }
};

// ── DELETE /api/donors/:id ───────────────────────────────────────────────────
const deleteDonor = async (req, res, next) => {
  try {
    const donor = await Donor.findByIdAndDelete(req.params.id);
    if (!donor) {
      return errorResponse(res, 404, "Donor not found");
    }
    return successResponse(res, 200, "Donor deleted successfully", {});
  } catch (error) {
    next(error);
  }
};

module.exports = { registerDonor, getAllDonors, getDonorById, updateDonor, deleteDonor };
