const BloodStock = require("../models/BloodStock");
const Donor = require("../models/Donor");
const { successResponse, errorResponse } = require("../utils/apiResponse");

// ── GET /api/blood/availability?group=A+ ────────────────────────────────────
const getBloodAvailability = async (req, res, next) => {
  try {
    const { group } = req.query;

    const filter = {};
    if (group) {
      const validGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
      if (!validGroups.includes(group)) {
        return errorResponse(res, 400, "Invalid blood group specified");
      }
      filter.bloodGroup = group;
    }

    const stock = await BloodStock.find(filter).sort({ bloodGroup: 1 });

    return successResponse(res, 200, "Blood availability fetched successfully", { stock });
  } catch (error) {
    next(error);
  }
};

// ── PUT /api/blood/stock/:group  (Admin — update stock units) ────────────────
const updateBloodStock = async (req, res, next) => {
  try {
    const { group } = req.params;
    const { units } = req.body;

    if (units === undefined || isNaN(units) || Number(units) < 0) {
      return errorResponse(res, 400, "Valid non-negative units value is required");
    }

    const stock = await BloodStock.findOneAndUpdate(
      { bloodGroup: group },
      { units: Number(units), lastUpdated: new Date() },
      { new: true, upsert: true, runValidators: true }
    );

    return successResponse(res, 200, "Blood stock updated successfully", { stock });
  } catch (error) {
    next(error);
  }
};

// ── GET /api/blood/donors?group=A+&city=Delhi  (find matching donors) ────────
const findDonorsByBloodGroup = async (req, res, next) => {
  try {
    const { group, city } = req.query;

    if (!group) {
      return errorResponse(res, 400, "Blood group query parameter is required");
    }

    const filter = { bloodGroup: group, availability: true };
    if (city) filter.city = new RegExp(city, "i");

    const donors = await Donor.find(filter).select("name phone city bloodGroup lastDonationDate");

    return successResponse(res, 200, "Available donors fetched", { count: donors.length, donors });
  } catch (error) {
    next(error);
  }
};

module.exports = { getBloodAvailability, updateBloodStock, findDonorsByBloodGroup };
