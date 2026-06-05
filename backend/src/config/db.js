const mongoose = require("mongoose");

const { mongoUri } = require("./env");

async function connectDB() {
  if (!mongoUri) {
    throw new Error("MONGO_URI is required to connect to MongoDB.");
  }

  mongoose.set("strictQuery", true);
  await mongoose.connect(mongoUri);
  console.log("MongoDB connected");
}

module.exports = connectDB;

