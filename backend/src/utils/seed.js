require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Admin = require("../models/Admin");
const BloodStock = require("../models/BloodStock");
const Donor = require("../models/Donor");

const seedData = async () => {
  await connectDB();

  // --- Seed blood stock ---
  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
  await BloodStock.deleteMany({});
  const stockData = bloodGroups.map((group) => ({
    bloodGroup: group,
    units: Math.floor(Math.random() * 50) + 5,
  }));
  await BloodStock.insertMany(stockData);
  console.log("✅ Blood stock seeded");

  // --- Seed default superadmin ---
  const existingAdmin = await Admin.findOne({ email: "admin@bloodbank.com" });
  if (!existingAdmin) {
    await Admin.create({
      name: "Super Admin",
      email: "admin@bloodbank.com",
      password: "admin123",
      role: "superadmin",
    });
    console.log("✅ Default admin created — email: admin@bloodbank.com | password: admin123");
  } else {
    console.log("ℹ️  Admin already exists, skipping");
  }

  // --- Seed sample donors ---
  await Donor.deleteMany({});
  await Donor.insertMany([
    { name: "Rahul Sharma",  phone: "9876543210", email: "rahul@example.com",  bloodGroup: "A+", age: 28, city: "Delhi",   availability: true  },
    { name: "Neha Gupta",   phone: "8765432109", email: "neha@example.com",   bloodGroup: "O-", age: 24, city: "Mumbai",  availability: true  },
    { name: "Arjun Singh",  phone: "9123456780", email: "arjun@example.com",  bloodGroup: "B+", age: 32, city: "Delhi",   availability: false },
    { name: "Priya Verma",  phone: "9988776655", email: "priya@example.com",  bloodGroup: "AB+",age: 26, city: "Pune",    availability: true  },
    { name: "Karan Mehta",  phone: "9871234560", email: "karan@example.com",  bloodGroup: "A-", age: 30, city: "Chennai", availability: true  },
  ]);
  console.log("✅ Sample donors seeded");

  process.exit(0);
};

seedData().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
