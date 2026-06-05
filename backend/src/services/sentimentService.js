const SentimentSnapshot = require("../models/SentimentSnapshot");
const User = require("../models/User");
const { fetchSentimentForTicker } = require("./aiService");

function labelFromScore(score) {
  if (score >= 0.05) return "positive";
  if (score <= -0.05) return "negative";
  return "neutral";
}

function startOfUtcDay(date = new Date()) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

function toArticle(article) {
  const score = Number(article.sentiment?.score ?? article.score ?? 0);
  return {
    title: article.title,
    summary: article.summary || "",
    url: article.url || "",
    source: article.source || "Unknown",
    publishedAt: article.publishedAt ? new Date(article.publishedAt) : undefined,
    score,
    label: article.sentiment?.label || article.label || labelFromScore(score)
  };
}

async function aggregateAndStoreTicker(ticker, options = {}) {
  const normalizedTicker = ticker.toUpperCase();
  const payload = await fetchSentimentForTicker(normalizedTicker, options.limit || 12);
  const articles = (payload.articles || []).filter((article) => article.title).map(toArticle);
  const aggregateScore =
    typeof payload.aggregate?.averageScore === "number"
      ? payload.aggregate.averageScore
      : articles.reduce((sum, article) => sum + article.score, 0) / Math.max(articles.length, 1);
  const date = startOfUtcDay(payload.aggregate?.timestamp ? new Date(payload.aggregate.timestamp) : new Date());

  return SentimentSnapshot.findOneAndUpdate(
    { ticker: normalizedTicker, date },
    {
      ticker: normalizedTicker,
      date,
      source: payload.source || "ai-service",
      aggregateScore,
      sentimentLabel: payload.aggregate?.label || labelFromScore(aggregateScore),
      articleCount: articles.length,
      articles
    },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );
}

async function getTickerHistory(ticker, days = 30) {
  const from = startOfUtcDay(new Date());
  from.setUTCDate(from.getUTCDate() - days);

  return SentimentSnapshot.find({
    ticker: ticker.toUpperCase(),
    date: { $gte: from }
  }).sort({ date: 1 });
}

async function refreshAllWatchlists() {
  const tickers = await User.distinct("watchlist.ticker");
  const results = await Promise.allSettled(tickers.map((ticker) => aggregateAndStoreTicker(ticker)));

  return {
    total: tickers.length,
    successCount: results.filter((result) => result.status === "fulfilled").length,
    failures: results
      .map((result, index) => ({ result, ticker: tickers[index] }))
      .filter(({ result }) => result.status === "rejected")
      .map(({ result, ticker }) => ({ ticker, error: result.reason.message }))
  };
}

module.exports = {
  aggregateAndStoreTicker,
  getTickerHistory,
  refreshAllWatchlists
};

