const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");

// GET /employees - List all employees
router.get("/", (req, res) => {
  Employee.findAll((err, employees) => {
    if (err) {
      console.error("Error fetching employees:", err);
      return res.status(500).json({ error: "Failed to fetch employees" });
    }
    res.json(employees);
  });
});

// POST /employees - Create a new employee
router.post("/", (req, res) => {
  const { name, role, email } = req.body;

  // Validation
  if (!name || !role || !email) {
    return res.status(400).json({
      error: "Missing required fields: name, role, and email are required",
    });
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Invalid email format" });
  }

  // Check if email already exists
  Employee.findByEmail(email, (err, existingEmployee) => {
    if (err) {
      console.error("Error checking email:", err);
      return res.status(500).json({ error: "Internal server error" });
    }

    if (existingEmployee) {
      return res.status(409).json({ error: "Email already exists" });
    }

    // Create new employee
    Employee.create({ name, role, email }, (err, newEmployee) => {
      if (err) {
        console.error("Error creating employee:", err);
        return res.status(500).json({ error: "Failed to create employee" });
      }
      res.status(201).json(newEmployee);
    });
  });
});

// GET /employees/:id - Get specific employee
router.get("/:id", (req, res) => {
  const { id } = req.params;

  Employee.findById(id, (err, employee) => {
    if (err) {
      console.error("Error fetching employee:", err);
      return res.status(500).json({ error: "Failed to fetch employee" });
    }

    if (!employee) {
      return res.status(404).json({ error: "Employee not found" });
    }

    res.json(employee);
  });
});

module.exports = router;
