const Donor = require("../models/Donor");
const DonationRecord = require("../models/DonationRecord");
const BloodStock = require("../models/BloodStock");
const { successResponse, errorResponse } = require("../utils/apiResponse");

// ── POST /api/donations/login  ───────────────────────────────────────────────
// Donor "logs in" using phone number — returns their profile + history
const donorLogin = async (req, res, next) => {
  try {
    const { phone } = req.body;
    if (!phone) return errorResponse(res, 400, "Phone number is required");

    const donor = await Donor.findOne({ phone: phone.trim() });
    if (!donor) {
      return errorResponse(res, 404, "No donor found with this phone number. Please register first.");
    }

    const donations = await DonationRecord.find({ donor: donor._id })
      .sort({ scheduledDate: -1 })
      .limit(10);

    return successResponse(res, 200, "Donor found", { donor, donations });
  } catch (error) {
    next(error);
  }
};

// ── POST /api/donations/schedule  ────────────────────────────────────────────
// Donor schedules a donation appointment
const scheduleDonation = async (req, res, next) => {
  try {
    const { donorId, donationCenter, city, scheduledDate, units, notes } = req.body;

    const donor = await Donor.findById(donorId);
    if (!donor) return errorResponse(res, 404, "Donor not found");

    // Enforce 90-day gap between donations
    const lastDonation = donor.lastDonationDate;
    if (lastDonation) {
      const daysSince = (Date.now() - new Date(lastDonation).getTime()) / (1000 * 60 * 60 * 24);
      if (daysSince < 90) {
        const nextEligible = new Date(lastDonation);
        nextEligible.setDate(nextEligible.getDate() + 90);
        return errorResponse(
          res, 400,
          `You must wait 90 days between donations. You are eligible again on ${nextEligible.toDateString()}.`
        );
      }
    }

    // Check for existing pending/scheduled donation
    const existing = await DonationRecord.findOne({ donor: donorId, status: "scheduled" });
    if (existing) {
      return errorResponse(res, 409, "You already have a scheduled donation appointment.");
    }

    const record = await DonationRecord.create({
      donor: donorId,
      bloodGroup: donor.bloodGroup,
      units: units || 1,
      donationCenter,
      city,
      scheduledDate: new Date(scheduledDate),
      notes: notes || null,
    });

    return successResponse(res, 201, "Donation appointment scheduled successfully", { record });
  } catch (error) {
    next(error);
  }
};

// ── PUT /api/donations/:id/complete  (Admin marks donation as received) ───────
const completeDonation = async (req, res, next) => {
  try {
    const record = await DonationRecord.findById(req.params.id).populate("donor");
    if (!record) return errorResponse(res, 404, "Donation record not found");
    if (record.status === "completed") return errorResponse(res, 400, "Already completed");

    record.status        = "completed";
    record.completedDate = new Date();
    await record.save();

    // Update donor's lastDonationDate and toggle availability off (cooldown)
    await Donor.findByIdAndUpdate(record.donor._id, {
      lastDonationDate: new Date(),
      availability: false,
    });

    // Add units to blood stock
    await BloodStock.findOneAndUpdate(
      { bloodGroup: record.bloodGroup },
      { $inc: { units: record.units }, lastUpdated: new Date() },
      { upsert: true }
    );

    return successResponse(res, 200, "Donation completed. Blood stock updated.", { record });
  } catch (error) {
    next(error);
  }
};

// ── PUT /api/donations/:id/cancel  ────────────────────────────────────────────
const cancelDonation = async (req, res, next) => {
  try {
    const record = await DonationRecord.findById(req.params.id);
    if (!record) return errorResponse(res, 404, "Donation record not found");
    if (record.status !== "scheduled") {
      return errorResponse(res, 400, "Only scheduled donations can be cancelled");
    }
    record.status = "cancelled";
    await record.save();
    return successResponse(res, 200, "Donation appointment cancelled", { record });
  } catch (error) {
    next(error);
  }
};

// ── GET /api/donations  (Admin — all donations) ───────────────────────────────
const getAllDonations = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const skip = (Number(page) - 1) * Number(limit);
    const [records, total] = await Promise.all([
      DonationRecord.find(filter)
        .populate("donor", "name phone bloodGroup city")
        .sort({ scheduledDate: -1 })
        .skip(skip)
        .limit(Number(limit)),
      DonationRecord.countDocuments(filter),
    ]);

    return successResponse(res, 200, "Donations fetched", {
      records,
      pagination: { total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / Number(limit)) },
    });
  } catch (error) {
    next(error);
  }
};

// ── GET /api/donations/donor/:donorId  (donor's own history) ─────────────────
const getDonorHistory = async (req, res, next) => {
  try {
    const records = await DonationRecord.find({ donor: req.params.donorId }).sort({ scheduledDate: -1 });
    return successResponse(res, 200, "Donation history fetched", { records });
  } catch (error) {
    next(error);
  }
};

module.exports = { donorLogin, scheduleDonation, completeDonation, cancelDonation, getAllDonations, getDonorHistory };