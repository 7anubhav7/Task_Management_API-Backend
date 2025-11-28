const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// GET /tasks - List all tasks with optional filtering
router.get("/", (req, res) => {
  const { status, employeeId } = req.query;
  const filters = {};

  if (status) {
    filters.status = status;
  }

  if (employeeId) {
    filters.employeeId = employeeId;
  }

  Task.findAll(filters, (err, tasks) => {
    if (err) {
      console.error("Error fetching tasks:", err);
      return res.status(500).json({ error: "Failed to fetch tasks" });
    }
    res.json(tasks);
  });
});

// POST /tasks - Create a new task
router.post("/", (req, res) => {
  const { title, description, status = "Pending", employeeId } = req.body;

  // Validation
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  if (
    status &&
    !["Pending", "In Progress", "Completed", "On Hold"].includes(status)
  ) {
    return res.status(400).json({
      error: "Status must be one of: Pending, In Progress, Completed, On Hold",
    });
  }

  Task.create({ title, description, status, employeeId }, (err, newTask) => {
    if (err) {
      console.error("Error creating task:", err);
      return res.status(500).json({ error: "Failed to create task" });
    }
    res.status(201).json(newTask);
  });
});

// GET /tasks/:id - Get a specific task
router.get("/:id", (req, res) => {
  const { id } = req.params;

  Task.findById(id, (err, task) => {
    if (err) {
      console.error("Error fetching task:", err);
      return res.status(500).json({ error: "Failed to fetch task" });
    }

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json(task);
  });
});

// PUT /tasks/:id - Update a task
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { title, description, status, employeeId } = req.body;

  // Validation
  if (!title && !description && !status && !employeeId) {
    return res.status(400).json({
      error:
        "At least one field (title, description, status, employeeId) is required for update",
    });
  }

  if (
    status &&
    !["Pending", "In Progress", "Completed", "On Hold"].includes(status)
  ) {
    return res.status(400).json({
      error: "Status must be one of: Pending, In Progress, Completed, On Hold",
    });
  }

  const updateData = {};
  if (title) updateData.title = title;
  if (description !== undefined) updateData.description = description;
  if (status) updateData.status = status;
  if (employeeId !== undefined) updateData.employeeId = employeeId;

  Task.update(id, updateData, (err, updatedTask) => {
    if (err) {
      if (err.message === "Task not found") {
        return res.status(404).json({ error: "Task not found" });
      }
      console.error("Error updating task:", err);
      return res.status(500).json({ error: "Failed to update task" });
    }
    res.json(updatedTask);
  });
});

// DELETE /tasks/:id - Delete a task
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  Task.delete(id, (err, result) => {
    if (err) {
      if (err.message === "Task not found") {
        return res.status(404).json({ error: "Task not found" });
      }
      console.error("Error deleting task:", err);
      return res.status(500).json({ error: "Failed to delete task" });
    }
    res.json(result);
  });
});

module.exports = router;
