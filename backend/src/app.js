const cors = require("cors");
const express = require("express");

const { corsOrigin } = require("./config/env");
const authRoutes = require("./routes/authRoutes");
const sentimentRoutes = require("./routes/sentimentRoutes");
const watchlistRoutes = require("./routes/watchlistRoutes");

const app = express();

app.use(
  cors({
    origin: corsOrigin,
    credentials: true
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "stock-sentiment-api" });
});

app.use("/api/auth", authRoutes);
app.use("/api/watchlist", watchlistRoutes);
app.use("/api/sentiment", sentimentRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    message: err.message || "Internal server error",
    ...(process.env.NODE_ENV === "development" ? { stack: err.stack } : {})
  });
});

module.exports = app;

