const Task = require("../models/Task");
const { taskSchema } = require("../utils/validators");

exports.createTask = async (req, res) => {
  const { error } = taskSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });

  const task = await Task.create({
    ...req.body,
    createdBy: req.user.id
  });
  res.json(task);
};

exports.getTasks = async (req, res) => {
  const tasks =
    req.user.role === "admin"
      ? await Task.find()
      : await Task.find({ createdBy: req.user.id });
  res.json(tasks);
};
