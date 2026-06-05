const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { jwtExpiresIn, jwtSecret } = require("../config/env");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

function signToken(user) {
  return jwt.sign({ sub: user._id.toString(), email: user.email }, jwtSecret, {
    expiresIn: jwtExpiresIn
  });
}

const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Name, email, and password are required.");
  }

  if (password.length < 8) {
    res.status(400);
    throw new Error("Password must be at least 8 characters.");
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    res.status(409);
    throw new Error("An account already exists for this email.");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    passwordHash
  });

  res.status(201).json({
    token: signToken(user),
    user: user.toPublicJSON()
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required.");
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+passwordHash");
  const isMatch = user ? await bcrypt.compare(password, user.passwordHash) : false;

  if (!isMatch) {
    res.status(401);
    throw new Error("Invalid email or password.");
  }

  res.json({
    token: signToken(user),
    user: user.toPublicJSON()
  });
});

const me = asyncHandler(async (req, res) => {
  res.json({ user: req.user.toPublicJSON() });
});

module.exports = {
  login,
  me,
  register
};

