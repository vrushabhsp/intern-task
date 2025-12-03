const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const User = require("../models/User");

// Get profile
router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

// Update profile
router.put("/me", auth, async (req, res) => {
  const updates = {};
  const { name, email } = req.body;
  if (name) updates.name = name;
  if (email) updates.email = email;
  try {
    const user = await User.findByIdAndUpdate(req.user.id, { $set: updates }, { new: true }).select("-password");
    res.json(user);
  } catch (err) { res.status(500).json({ msg: "Server error" }); }
});

module.exports = router;
