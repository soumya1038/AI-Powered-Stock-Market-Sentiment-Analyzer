require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");
const { port } = require("./config/env");
const startSentimentScheduler = require("./jobs/sentimentCron");

async function startServer() {
  await connectDB();

  app.listen(port, () => {
    console.log(`API server running on port ${port}`);
  });

  startSentimentScheduler();
}

startServer().catch((error) => {
  console.error("Failed to start API server", error.message);
  process.exit(1);
});

