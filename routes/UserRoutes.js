const express = require("express");
const User = require("../models/User");

const router = express.Router();


// GET http://localhost:8081/users
router.get("/users", async (req, res) => {
  try {
    const users = await User.find({});
    return res.status(200).json(users);
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
});


// POST http://localhost:8081/users
router.post("/users", async (req, res) => {
  try {
    const user = new User(req.body);
    const saved = await user.save();
    return res.status(201).json(saved);
  } catch (err) {
    // Schema validation errors
    if (err?.name === "ValidationError") {
      const validationErrors = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ errors: validationErrors });
    }

    // Duplicate email (unique index)
    const code = err?.code || err?.cause?.code;
    if (code === 11000) {
      return res.status(409).json({
        error: "Duplicate email",
        details: err.keyValue
      });
    }

    console.log(err);
    return res.status(500).json({ status: false, message: "Server error" });
  }
});

module.exports = router;
