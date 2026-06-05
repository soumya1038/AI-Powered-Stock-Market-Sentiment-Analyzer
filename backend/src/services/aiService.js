const axios = require("axios");

const { aiServiceUrl } = require("../config/env");

async function fetchSentimentForTicker(ticker, limit = 12) {
  const response = await axios.get(`${aiServiceUrl}/api/sentiment`, {
    params: { ticker, limit },
    timeout: 30000
  });

  return response.data;
}

module.exports = {
  fetchSentimentForTicker
};

