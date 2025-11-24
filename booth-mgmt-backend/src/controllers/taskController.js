const Task = require("../models/Task");

exports.createTask = async (req, res) => {
  try {
    const payload = req.body;
    payload.assignedBy = req.user._id;
    const task = await Task.create(payload);
    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Create task failed" });
  }
}

exports.listTasks = async (req, res) => {
  try {
    const q = { };
    if (req.query.boothId) q.boothId = req.query.boothId;
    if (req.query.assignedTo) q.assignedTo = req.query.assignedTo;
    const tasks = await Task.find(q).limit(200).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "List tasks failed" });
  }
}

exports.completeTask = async (req, res) => {
  try {
    const id = req.params.id;
    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    task.status = "completed";
    task.completedAt = new Date();
    if (req.body.notes) task.notes = req.body.notes;
    await task.save();
    res.json({ id: task._id, status: task.status, completedAt: task.completedAt });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Complete task failed" });
  }
}
