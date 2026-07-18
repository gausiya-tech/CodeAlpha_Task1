
const express = require("express");
const bcrypt = require("bcryptjs");

const User = require("../models/User");

const router = express.Router();

// Register

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exist = await User.findOne({ email });

    if (exist) {
      return res
        .status(400)
        .json({
          message: "Email already exists",
        });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hash,
    });

    res.json({
      message: "Registration Successful",
      user,
    });
  } catch (err) {
    res.status(500).json(err);
  }
});

// Login

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email,
    });

    if (!user) {
      return res
        .status(400)
        .json({
          message: "User not found",
        });
    }

    const match = await bcrypt.compare(
      password,
      user.password
    );

    if (!match) {
      return res
        .status(400)
        .json({
          message: "Wrong Password",
        });
    }

    res.json({
      message: "Login Successful",
      user,
    });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;

