const mongoose = require("mongoose");

const receiverSchema = new mongoose.Schema(
  {
    patientName: {
      type: String,
      required: [true, "Patient name is required"],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: 0,
      max: 120,
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: true,
    },
    bloodGroup: {
      type: String,
      required: [true, "Blood group is required"],
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    },
    unitsNeeded: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },
    hospital: {
      type: String,
      required: [true, "Hospital name is required"],
      trim: true,
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },
    contactNumber: {
      type: String,
      required: [true, "Contact number is required"],
      match: [/^[6-9]\d{9}$/, "Enter a valid 10-digit phone number"],
    },
    attendantName: {
      type: String,
      trim: true,
      default: null,
    },
    attendantPhone: {
      type: String,
      match: [/^[6-9]\d{9}$/, "Enter a valid 10-digit phone number"],
      default: null,
    },
    urgency: {
      type: String,
      enum: ["low", "medium", "high", "critical"],
      default: "medium",
    },
    reason: {
      type: String,
      trim: true,
      maxlength: 500,
      default: null,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "fulfilled", "rejected", "cancelled"],
      default: "pending",
    },
    requestId: {
      type: String,
      unique: true,
    },
    adminNotes: {
      type: String,
      default: null,
    },
    fulfilledAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

// Auto-generate a human-readable request ID before saving
receiverSchema.pre("save", function (next) {
  if (!this.requestId) {
    const ts   = Date.now().toString(36).toUpperCase();
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    this.requestId = `BBR-${ts}-${rand}`;
  }
  next();
});

receiverSchema.index({ status: 1, urgency: 1 });
receiverSchema.index({ contactNumber: 1 });
receiverSchema.index({ requestId: 1 });

module.exports = mongoose.model("Receiver", receiverSchema);