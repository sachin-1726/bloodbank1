const Receiver = require("../models/Receiver");
const BloodStock = require("../models/BloodStock");
const { successResponse, errorResponse } = require("../utils/apiResponse");

// ── POST /api/receivers/request  (Public — receiver submits request) ──────────
const createRequest = async (req, res, next) => {
  try {
    const {
      patientName, age, gender, bloodGroup, unitsNeeded,
      hospital, city, contactNumber,
      attendantName, attendantPhone, urgency, reason,
    } = req.body;

    // Check stock availability as advisory (don't block request)
    const stock = await BloodStock.findOne({ bloodGroup });
    const stockUnits = stock ? stock.units : 0;

    const receiver = await Receiver.create({
      patientName, age, gender, bloodGroup, unitsNeeded,
      hospital, city, contactNumber,
      attendantName: attendantName || null,
      attendantPhone: attendantPhone || null,
      urgency: urgency || "medium",
      reason: reason || null,
    });

    return successResponse(res, 201, "Blood request submitted successfully", {
      receiver,
      stockAvailable: stockUnits,
      advisory: stockUnits < unitsNeeded
        ? `Note: Current stock for ${bloodGroup} is ${stockUnits} units. Your request has been logged and our team will contact you.`
        : null,
    });
  } catch (error) {
    next(error);
  }
};

// ── GET /api/receivers/track?requestId=BBR-xxx  OR  ?phone=98765 ─────────────
// Public — receiver tracks their own request status
const trackRequest = async (req, res, next) => {
  try {
    const { requestId, phone } = req.query;

    if (!requestId && !phone) {
      return errorResponse(res, 400, "Provide either requestId or phone number to track");
    }

    let requests;
    if (requestId) {
      const r = await Receiver.findOne({ requestId: requestId.trim().toUpperCase() });
      requests = r ? [r] : [];
    } else {
      requests = await Receiver.find({ contactNumber: phone.trim() })
        .sort({ createdAt: -1 })
        .limit(5);
    }

    if (!requests.length) {
      return errorResponse(res, 404, "No request found with the provided details");
    }

    return successResponse(res, 200, "Request(s) found", { requests });
  } catch (error) {
    next(error);
  }
};

// ── GET /api/receivers  (Admin — all receiver requests) ───────────────────────
const getAllRequests = async (req, res, next) => {
  try {
    const { status, urgency, bloodGroup, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (status)     filter.status = status;
    if (urgency)    filter.urgency = urgency;
    if (bloodGroup) filter.bloodGroup = bloodGroup;

    const skip = (Number(page) - 1) * Number(limit);
    const [requests, total] = await Promise.all([
      Receiver.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Receiver.countDocuments(filter),
    ]);

    return successResponse(res, 200, "Receiver requests fetched", {
      requests,
      pagination: { total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / Number(limit)) },
    });
  } catch (error) {
    next(error);
  }
};

// ── PUT /api/receivers/:id/status  (Admin — update status) ───────────────────
const updateStatus = async (req, res, next) => {
  try {
    const { status, adminNotes } = req.body;

    const updates = { status };
    if (adminNotes) updates.adminNotes = adminNotes;
    if (status === "fulfilled") updates.fulfilledAt = new Date();

    // If fulfilling, deduct from blood stock
    if (status === "fulfilled") {
      const receiver = await Receiver.findById(req.params.id);
      if (receiver) {
        await BloodStock.findOneAndUpdate(
          { bloodGroup: receiver.bloodGroup },
          { $inc: { units: -receiver.unitsNeeded }, lastUpdated: new Date() }
        );
      }
    }

    const receiver = await Receiver.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!receiver) return errorResponse(res, 404, "Request not found");

    return successResponse(res, 200, `Request status updated to "${status}"`, { receiver });
  } catch (error) {
    next(error);
  }
};

// ── GET /api/receivers/:id  ───────────────────────────────────────────────────
const getById = async (req, res, next) => {
  try {
    const receiver = await Receiver.findById(req.params.id);
    if (!receiver) return errorResponse(res, 404, "Request not found");
    return successResponse(res, 200, "Request fetched", { receiver });
  } catch (error) {
    next(error);
  }
};

module.exports = { createRequest, trackRequest, getAllRequests, updateStatus, getById };