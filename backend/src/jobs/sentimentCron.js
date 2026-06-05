const cron = require("node-cron");

const { cronTimezone, sentimentCron, sentimentCronEnabled } = require("../config/env");
const { refreshAllWatchlists } = require("../services/sentimentService");

function startSentimentScheduler() {
  if (!sentimentCronEnabled) {
    console.log("Sentiment cron disabled");
    return null;
  }

  const task = cron.schedule(
    sentimentCron,
    async () => {
      try {
        const result = await refreshAllWatchlists();
        console.log(`Sentiment cron refreshed ${result.successCount}/${result.total} tickers`);
      } catch (error) {
        console.error("Sentiment cron failed", error.message);
      }
    },
    {
      scheduled: true,
      timezone: cronTimezone
    }
  );

  console.log(`Sentiment cron scheduled: ${sentimentCron} (${cronTimezone})`);
  return task;
}

module.exports = startSentimentScheduler;

