const env = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET || "development_jwt_secret_change_me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:5173",
  aiServiceUrl: process.env.AI_SERVICE_URL || "http://localhost:8000",
  sentimentCronEnabled: process.env.SENTIMENT_CRON_ENABLED !== "false",
  sentimentCron: process.env.SENTIMENT_CRON || "0 6 * * *",
  cronTimezone: process.env.CRON_TIMEZONE || "Asia/Kolkata"
};

if (env.nodeEnv === "production" && env.jwtSecret === "development_jwt_secret_change_me") {
  throw new Error("JWT_SECRET must be set in production.");
}

module.exports = env;

