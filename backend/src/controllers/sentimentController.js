const SentimentSnapshot = require("../models/SentimentSnapshot");
const { aggregateAndStoreTicker, getTickerHistory } = require("../services/sentimentService");
const asyncHandler = require("../utils/asyncHandler");

const refreshTicker = asyncHandler(async (req, res) => {
  const ticker = req.params.ticker.toUpperCase();
  const snapshot = await aggregateAndStoreTicker(ticker, {
    limit: Number(req.query.limit || 12)
  });

  res.json({ snapshot });
});

const getHistory = asyncHandler(async (req, res) => {
  const ticker = req.params.ticker.toUpperCase();
  const days = Math.min(Number(req.query.days || 30), 365);
  const history = await getTickerHistory(ticker, days);

  res.json({ ticker, history });
});

const getLatestNews = asyncHandler(async (req, res) => {
  const ticker = req.params.ticker.toUpperCase();
  const snapshot = await SentimentSnapshot.findOne({ ticker }).sort({ date: -1 });

  res.json({
    ticker,
    articles: snapshot?.articles || [],
    aggregate: snapshot
      ? {
          score: snapshot.aggregateScore,
          label: snapshot.sentimentLabel,
          articleCount: snapshot.articleCount,
          date: snapshot.date
        }
      : null
  });
});

const getWatchlistSummary = asyncHandler(async (req, res) => {
  const tickers = req.user.watchlist.map((item) => item.ticker);
  const latestSnapshots = await Promise.all(
    tickers.map((ticker) => SentimentSnapshot.findOne({ ticker }).sort({ date: -1 }))
  );

  const summary = tickers.map((ticker, index) => ({
    ticker,
    name: req.user.watchlist.find((item) => item.ticker === ticker)?.name || "",
    latest: latestSnapshots[index]
      ? {
          score: latestSnapshots[index].aggregateScore,
          label: latestSnapshots[index].sentimentLabel,
          articleCount: latestSnapshots[index].articleCount,
          date: latestSnapshots[index].date
        }
      : null
  }));

  res.json({ summary });
});

module.exports = {
  getHistory,
  getLatestNews,
  getWatchlistSummary,
  refreshTicker
};

