const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const jwt = require("jsonwebtoken");

// Middleware to check JWT
const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if(!token) return res.status(401).json({ error: "Not authorized" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch(err) {
    res.status(401).json({ error: "Token invalid" });
  }
};

// Create Task
router.post("/", protect, async (req, res) => {
  try {
    const task = await Task.create({...req.body, user: req.user.id});
    res.status(201).json(task);
  } catch(err) { res.status(500).json({ error: err.message }); }
});

// Get User Tasks
router.get("/", protect, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ dueDate: 1 });
    res.json(tasks);
  } catch(err) { res.status(500).json({ error: err.message }); }
});

// Update Task
router.put("/:id", protect, async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(task);
  } catch(err) { res.status(500).json({ error: err.message }); }
});

// Delete Task
router.delete("/:id", protect, async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
  } catch(err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
