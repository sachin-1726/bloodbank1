const mongoose = require("mongoose");

const bloodRequestSchema = new mongoose.Schema(
  {
    patientName: {
      type: String,
      required: [true, "Patient name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    hospital: {
      type: String,
      required: [true, "Hospital name is required"],
      trim: true,
    },
    bloodGroup: {
      type: String,
      required: [true, "Blood group is required"],
      enum: {
        values: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
        message: "{VALUE} is not a valid blood group",
      },
    },
    units: {
      type: Number,
      required: [true, "Number of units is required"],
      min: [1, "Minimum 1 unit required"],
      max: [10, "Cannot request more than 10 units at once"],
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },
    contactNumber: {
      type: String,
      required: [true, "Contact number is required"],
      match: [/^[6-9]\d{9}$/, "Please enter a valid 10-digit phone number"],
    },
    urgency: {
      type: String,
      required: [true, "Urgency level is required"],
      enum: {
        values: ["low", "medium", "high", "critical"],
        message: "{VALUE} is not a valid urgency level",
      },
      default: "medium",
    },
    status: {
      type: String,
      enum: {
        values: ["pending", "approved", "fulfilled", "rejected"],
        message: "{VALUE} is not a valid status",
      },
      default: "pending",
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, "Notes cannot exceed 500 characters"],
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Index for status + urgency queries
bloodRequestSchema.index({ status: 1, urgency: 1, createdAt: -1 });

module.exports = mongoose.model("BloodRequest", bloodRequestSchema);
