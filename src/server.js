
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Existing routes
const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");

// Admin routes
const adminRoutes = require("./routes/admin");
const adminLoginRoutes = require("./routes/adminLogin");

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/admin", adminLoginRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "Registration Approval Server is running"
  });
});

// Database connection
if (process.env.MONGODB_URI) {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((error) => console.error("MongoDB error:", error));
}

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
