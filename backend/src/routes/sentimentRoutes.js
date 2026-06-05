const express = require("express");

const {
  getHistory,
  getLatestNews,
  getWatchlistSummary,
  refreshTicker
} = require("../controllers/sentimentController");
const protect = require("../middleware/auth");

const router = express.Router();

router.use(protect);

router.get("/watchlist/summary", getWatchlistSummary);
router.post("/:ticker/refresh", refreshTicker);
router.get("/:ticker/history", getHistory);
router.get("/:ticker/latest-news", getLatestNews);

module.exports = router;

