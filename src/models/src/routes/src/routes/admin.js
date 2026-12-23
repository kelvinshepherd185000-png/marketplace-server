
const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");

function adminAuth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Admin login required" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Admin access only" });
    }

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid admin token" });
  }
}

// Pending registrations
router.get("/pending", adminAuth, async (req, res) => {
  try {
    const users = await User.find({ status: "pending" })
      .select("-password");

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Accept registration
router.patch("/accept/:id", adminAuth, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        status: "accepted",
        approvedAt: new Date(),
        declinedAt: null
      },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User accepted", user });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Decline registration
router.patch("/decline/:id", adminAuth, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        status: "declined",
        declinedAt: new Date()
      },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User declined", user });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Remove accepted user (manual admin action only)
router.delete("/remove/:id", adminAuth, async (req, res) => {
  try {
    const user = await User.findOneAndDelete({
      _id: req.params.id,
      status: "accepted"
    });

    if (!user) {
      return res.status(404).json({
        message: "Accepted user not found"
      });
    }

    res.json({ message: "User manually removed" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
