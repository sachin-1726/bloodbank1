const BloodRequest = require("../models/BloodRequest");
const { successResponse, errorResponse } = require("../utils/apiResponse");

// ── POST /api/requests ───────────────────────────────────────────────────────
const createRequest = async (req, res, next) => {
  try {
    const { patientName, hospital, bloodGroup, units, city, contactNumber, urgency, notes } = req.body;

    const request = await BloodRequest.create({
      patientName,
      hospital,
      bloodGroup,
      units,
      city,
      contactNumber,
      urgency: urgency || "medium",
      notes: notes || null,
    });

    return successResponse(res, 201, "Blood request submitted successfully", { request });
  } catch (error) {
    next(error);
  }
};

// ── GET /api/requests ────────────────────────────────────────────────────────
const getAllRequests = async (req, res, next) => {
  try {
    const {
      status,
      urgency,
      bloodGroup,
      page = 1,
      limit = 10,
      sort = "-createdAt",
    } = req.query;

    const filter = {};
    if (status)     filter.status = status;
    if (urgency)    filter.urgency = urgency;
    if (bloodGroup) filter.bloodGroup = bloodGroup;

    const skip = (Number(page) - 1) * Number(limit);

    const [requests, total] = await Promise.all([
      BloodRequest.find(filter).sort(sort).skip(skip).limit(Number(limit)),
      BloodRequest.countDocuments(filter),
    ]);

    return successResponse(res, 200, "Blood requests fetched successfully", {
      requests,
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

// ── GET /api/requests/:id ────────────────────────────────────────────────────
const getRequestById = async (req, res, next) => {
  try {
    const request = await BloodRequest.findById(req.params.id);
    if (!request) {
      return errorResponse(res, 404, "Blood request not found");
    }
    return successResponse(res, 200, "Blood request fetched successfully", { request });
  } catch (error) {
    next(error);
  }
};

// ── PUT /api/requests/:id/status ─────────────────────────────────────────────
const updateRequestStatus = async (req, res, next) => {
  try {
    const { status, notes } = req.body;

    const updates = { status };
    if (notes) updates.notes = notes;

    const request = await BloodRequest.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!request) {
      return errorResponse(res, 404, "Blood request not found");
    }

    return successResponse(res, 200, `Request status updated to "${status}"`, { request });
  } catch (error) {
    next(error);
  }
};

// ── DELETE /api/requests/:id ─────────────────────────────────────────────────
const deleteRequest = async (req, res, next) => {
  try {
    const request = await BloodRequest.findByIdAndDelete(req.params.id);
    if (!request) {
      return errorResponse(res, 404, "Blood request not found");
    }
    return successResponse(res, 200, "Blood request deleted successfully", {});
  } catch (error) {
    next(error);
  }
};

module.exports = { createRequest, getAllRequests, getRequestById, updateRequestStatus, deleteRequest };
