const mongoose = require("mongoose");

const donorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Donor name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      match: [/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian phone number"],
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
      default: null,
    },
    bloodGroup: {
      type: String,
      required: [true, "Blood group is required"],
      enum: {
        values: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
        message: "{VALUE} is not a valid blood group",
      },
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [18, "Donor must be at least 18 years old"],
      max: [65, "Donor age cannot exceed 65 years"],
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },
    lastDonationDate: {
      type: Date,
      default: null,
    },
    availability: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for fast blood group + city queries
donorSchema.index({ bloodGroup: 1, city: 1, availability: 1 });

module.exports = mongoose.model("Donor", donorSchema);
