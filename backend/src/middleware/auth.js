const jwt = require("jsonwebtoken");

const { jwtSecret } = require("../config/env");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    res.status(401);
    throw new Error("Authentication token is required.");
  }

  let payload;
  try {
    payload = jwt.verify(token, jwtSecret);
  } catch (error) {
    res.status(401);
    throw new Error("Session expired. Please log in again.");
  }

  const user = await User.findById(payload.sub);
  if (!user) {
    res.status(401);
    throw new Error("User no longer exists.");
  }

  req.user = user;
  next();
});

module.exports = protect;

