const router = require("express").Router();
const Task = require("../models/Task");

// ✅ GET ALL TASKS (PASTE HERE)
router.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// ADD TASK
router.post("/", async (req, res) => {
  const task = await Task.create({
    title: req.body.title
  });
  res.json(task);
});

// UPDATE TASK
router.put("/:id", async (req, res) => {
  const updatedTask = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedTask);
});

// DELETE TASK
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});

module.exports = router;
