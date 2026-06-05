const express = require("express");

const {
  addWatchlistItem,
  getWatchlist,
  removeWatchlistItem
} = require("../controllers/watchlistController");
const protect = require("../middleware/auth");

const router = express.Router();

router.use(protect);

router.get("/", getWatchlist);
router.post("/", addWatchlistItem);
router.delete("/:ticker", removeWatchlistItem);

module.exports = router;

