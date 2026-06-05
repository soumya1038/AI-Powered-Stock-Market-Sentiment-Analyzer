import { RefreshCw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import api from "../api/client";
import NewsList from "./NewsList";
import SentimentChart from "./SentimentChart";
import StatCard from "./StatCard";

function StockWorkspace({ ticker }) {
  const [history, setHistory] = useState([]);
  const [articles, setArticles] = useState([]);
  const [aggregate, setAggregate] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const latest = useMemo(() => history.at(-1), [history]);
  const score = latest?.aggregateScore ?? aggregate?.score ?? 0;
  const label = latest?.sentimentLabel ?? aggregate?.label ?? "neutral";

  async function loadStoredData() {
    if (!ticker) return;
    setError("");
    setLoading(true);

    try {
      const [historyResponse, newsResponse] = await Promise.all([
        api.get(`/sentiment/${ticker}/history`, { params: { days: 60 } }),
        api.get(`/sentiment/${ticker}/latest-news`)
      ]);
      setHistory(historyResponse.data.history || []);
      setArticles(newsResponse.data.articles || []);
      setAggregate(newsResponse.data.aggregate);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Could not load sentiment data.");
    } finally {
      setLoading(false);
    }
  }

  async function refreshSentiment() {
    setError("");
    setRefreshing(true);

    try {
      await api.post(`/sentiment/${ticker}/refresh`);
      await loadStoredData();
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Could not refresh sentiment.");
    } finally {
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadStoredData();
  }, [ticker]);

  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Aggregate Score" value={Number(score).toFixed(3)} tone={label} />
        <StatCard label="Sentiment" value={label} tone={label} />
        <StatCard label="Articles Stored" value={articles.length} tone="neutral" />
      </div>

      <section className="rounded-md border border-line bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold">Sentiment Trend</h3>
            <p className="text-sm text-muted">Daily aggregate score from stored analysis</p>
          </div>
          <button
            className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brandDark disabled:cursor-not-allowed disabled:opacity-60"
            disabled={refreshing}
            onClick={refreshSentiment}
            type="button"
          >
            <RefreshCw className={refreshing ? "animate-spin" : ""} size={16} />
            {refreshing ? "Refreshing" : "Refresh"}
          </button>
        </div>

        {error ? <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p> : null}
        {loading ? (
          <div className="grid h-[320px] place-items-center rounded-md bg-slate-50 text-sm text-muted">
            Loading sentiment data
          </div>
        ) : (
          <SentimentChart history={history} />
        )}
      </section>

      <NewsList articles={articles} />
    </div>
  );
}

export default StockWorkspace;

