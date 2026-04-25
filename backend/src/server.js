require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const { errorHandler, notFound } = require("./middleware/errorMiddleware");

// ── Route imports ────────────────────────────────────────────────────────────
const donorRoutes   = require("./routes/donorRoutes");
const bloodRoutes   = require("./routes/bloodRoutes");
const requestRoutes = require("./routes/requestRoutes");
const adminRoutes   = require("./routes/adminRoutes");
const donationRoutes = require("./routes/donationRoutes");
const receiverRoutes = require("./routes/receiverRoutes");

// ── Connect to MongoDB ───────────────────────────────────────────────────────
connectDB();

const app = express();

// ── Global middleware ────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_URL || "*",
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// ── Health check ─────────────────────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Blood Bank API is running",
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

// ── API routes ────────────────────────────────────────────────────────────────
app.use("/api/donors",   donorRoutes);
app.use("/api/blood",    bloodRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/admin",    adminRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/receivers", receiverRoutes);

// ── Error handling (must be last) ─────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ── Start server ──────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`);
});
