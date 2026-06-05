const asyncHandler = require("../utils/asyncHandler");

function normalizeTicker(ticker) {
  return String(ticker || "")
    .trim()
    .toUpperCase();
}

function assertTicker(ticker) {
  if (!/^[A-Z0-9.-]{1,12}$/.test(ticker)) {
    throw new Error("Ticker must be 1 to 12 characters using letters, numbers, dots, or dashes.");
  }
}

const getWatchlist = asyncHandler(async (req, res) => {
  res.json({ watchlist: req.user.watchlist });
});

const addWatchlistItem = asyncHandler(async (req, res) => {
  const ticker = normalizeTicker(req.body.ticker);
  assertTicker(ticker);

  const existing = req.user.watchlist.find((item) => item.ticker === ticker);
  if (!existing) {
    req.user.watchlist.push({
      ticker,
      name: String(req.body.name || "").trim()
    });
    await req.user.save();
  }

  res.status(existing ? 200 : 201).json({ watchlist: req.user.watchlist });
});

const removeWatchlistItem = asyncHandler(async (req, res) => {
  const ticker = normalizeTicker(req.params.ticker);
  req.user.watchlist = req.user.watchlist.filter((item) => item.ticker !== ticker);
  await req.user.save();

  res.json({ watchlist: req.user.watchlist });
});

module.exports = {
  addWatchlistItem,
  getWatchlist,
  removeWatchlistItem
};

