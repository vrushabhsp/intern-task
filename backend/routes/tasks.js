const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Task = require("../models/Task");

// Create task
router.post("/", auth, async (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ msg: "Title required" });
  try {
    const task = new Task({ user: req.user.id, title, description });
    await task.save();
    res.json(task);
  } catch (err) { res.status(500).json({ msg: "Server error" }); }
});

// Read tasks (with simple search and filter)
router.get("/", auth, async (req, res) => {
  const { q, completed } = req.query;
  const filter = { user: req.user.id };
  if (q) filter.title = { $regex: q, $options: "i" };
  if (typeof completed !== "undefined") filter.completed = completed === "true";
  try {
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) { res.status(500).json({ msg: "Server error" }); }
});

// Update task
router.put("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, req.body, { new: true });
    if (!task) return res.status(404).json({ msg: "Not found" });
    res.json(task);
  } catch (err) { res.status(500).json({ msg: "Server error" }); }
});

// Delete task
router.delete("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ msg: "Not found" });
    res.json({ msg: "Deleted" });
  } catch (err) { res.status(500).json({ msg: "Server error" }); }
});

module.exports = router;
