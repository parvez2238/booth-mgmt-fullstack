const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  title: String,
  description: String,
  boothId: { type: mongoose.Types.ObjectId, ref: "Booth", index: true },
  assignedTo: { type: mongoose.Types.ObjectId, ref: "User", index: true },
  assignedBy: { type: mongoose.Types.ObjectId, ref: "User" },
  dueAt: Date,
  priority: { type: String, enum: ["low","medium","high"], default: "medium" },
  status: { type: String, enum: ["pending","in_progress","completed","blocked"], default: "pending" },
  attachments: [{ url: String, type: String }],
  completedAt: Date
}, { timestamps: true });

module.exports = mongoose.model("Task", TaskSchema);
