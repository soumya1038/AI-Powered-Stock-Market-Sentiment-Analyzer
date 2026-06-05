const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    summary: { type: String, default: "" },
    url: { type: String, default: "" },
    source: { type: String, default: "Unknown" },
    publishedAt: { type: Date },
    score: { type: Number, required: true },
    label: { type: String, enum: ["positive", "neutral", "negative"], required: true }
  },
  { _id: false }
);

const sentimentSnapshotSchema = new mongoose.Schema(
  {
    ticker: { type: String, required: true, uppercase: true, trim: true, index: true },
    date: { type: Date, required: true, index: true },
    source: { type: String, default: "ai-service" },
    aggregateScore: { type: Number, required: true },
    sentimentLabel: { type: String, enum: ["positive", "neutral", "negative"], required: true },
    articleCount: { type: Number, default: 0 },
    articles: [articleSchema]
  },
  { timestamps: true }
);

sentimentSnapshotSchema.index({ ticker: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("SentimentSnapshot", sentimentSnapshotSchema);

