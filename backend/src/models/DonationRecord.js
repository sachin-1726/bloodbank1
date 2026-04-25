const mongoose = require("mongoose");

const donationRecordSchema = new mongoose.Schema(
  {
    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Donor",
      required: true,
    },
    bloodGroup: {
      type: String,
      required: true,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    },
    units: {
      type: Number,
      default: 1,
      min: [1, "Minimum 1 unit"],
      max: [2, "Maximum 2 units per donation"],
    },
    donationCenter: {
      type: String,
      required: [true, "Donation center is required"],
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["scheduled", "completed", "cancelled"],
      default: "scheduled",
    },
    scheduledDate: {
      type: Date,
      required: [true, "Scheduled date is required"],
    },
    completedDate: {
      type: Date,
      default: null,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 300,
      default: null,
    },
    certificate: {
      type: String, // could store a cert ID / URL later
      default: null,
    },
  },
  { timestamps: true }
);

donationRecordSchema.index({ donor: 1, status: 1 });
donationRecordSchema.index({ scheduledDate: -1 });

module.exports = mongoose.model("DonationRecord", donationRecordSchema);