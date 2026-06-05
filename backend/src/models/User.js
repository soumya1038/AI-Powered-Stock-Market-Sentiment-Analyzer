const mongoose = require("mongoose");

const watchlistItemSchema = new mongoose.Schema(
  {
    ticker: { type: String, required: true, uppercase: true, trim: true },
    name: { type: String, default: "" }
  },
  { _id: false, timestamps: true }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    watchlist: {
      type: [watchlistItemSchema],
      default: []
    }
  },
  { timestamps: true }
);

userSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    id: this._id.toString(),
    name: this.name,
    email: this.email,
    watchlist: this.watchlist,
    createdAt: this.createdAt
  };
};

module.exports = mongoose.model("User", userSchema);

