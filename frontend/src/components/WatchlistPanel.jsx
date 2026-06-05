import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

import api from "../api/client";

function WatchlistPanel({ selectedTicker, onSelectTicker }) {
  const [watchlist, setWatchlist] = useState([]);
  const [ticker, setTicker] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  async function loadWatchlist() {
    const response = await api.get("/watchlist");
    const nextWatchlist = response.data.watchlist || [];
    setWatchlist(nextWatchlist);

    if (!nextWatchlist.find((item) => item.ticker === selectedTicker) && nextWatchlist[0]) {
      onSelectTicker(nextWatchlist[0].ticker);
    }
  }

  async function addTicker(event) {
    event.preventDefault();
    setError("");

    try {
      const response = await api.post("/watchlist", { ticker, name });
      setWatchlist(response.data.watchlist || []);
      onSelectTicker(ticker.trim().toUpperCase());
      setTicker("");
      setName("");
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Could not add ticker.");
    }
  }

  async function removeTicker(tickerToRemove) {
    const response = await api.delete(`/watchlist/${tickerToRemove}`);
    const nextWatchlist = response.data.watchlist || [];
    setWatchlist(nextWatchlist);

    if (tickerToRemove === selectedTicker) {
      onSelectTicker(nextWatchlist[0]?.ticker || "AAPL");
    }
  }

  useEffect(() => {
    loadWatchlist().catch(() => setError("Could not load watchlist."));
  }, []);

  return (
    <div className="rounded-md border border-line bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">My Watchlist</h2>
          <p className="text-sm text-muted">{watchlist.length} tracked stocks</p>
        </div>
      </div>

      <div className="space-y-2">
        {watchlist.length ? (
          watchlist.map((item) => (
            <div
              className={`group flex items-center justify-between gap-3 rounded-md border px-3 py-3 transition ${
                item.ticker === selectedTicker ? "border-brand bg-emerald-50" : "border-line hover:border-emerald-200"
              }`}
              key={item.ticker}
            >
              <button className="min-w-0 text-left" onClick={() => onSelectTicker(item.ticker)} type="button">
                <p className="font-semibold">{item.ticker}</p>
                {item.name ? <p className="truncate text-sm text-muted">{item.name}</p> : null}
              </button>
              <button
                aria-label={`Remove ${item.ticker}`}
                className="grid h-8 w-8 place-items-center rounded-md text-muted opacity-70 transition hover:bg-red-50 hover:text-red-600 group-hover:opacity-100"
                onClick={() => removeTicker(item.ticker)}
                type="button"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        ) : (
          <div className="rounded-md bg-slate-50 px-3 py-8 text-center text-sm text-muted">
            Add your first stock to start tracking sentiment.
          </div>
        )}
      </div>

      <form className="mt-5 space-y-3 border-t border-line pt-4" onSubmit={addTicker}>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Ticker</span>
          <input
            className="w-full rounded-md border border-line px-3 py-2 text-sm font-semibold uppercase outline-none transition focus:border-brand"
            maxLength={12}
            onChange={(event) => setTicker(event.target.value.toUpperCase())}
            placeholder="AAPL"
            required
            type="text"
            value={ticker}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Company name</span>
          <input
            className="w-full rounded-md border border-line px-3 py-2 text-sm outline-none transition focus:border-brand"
            onChange={(event) => setName(event.target.value)}
            placeholder="Apple Inc."
            type="text"
            value={name}
          />
        </label>
        {error ? <p className="rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p> : null}
        <button
          className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-brand px-4 py-2 text-sm font-semibold text-brand transition hover:bg-emerald-50"
          type="submit"
        >
          <Plus size={16} />
          Add Stock
        </button>
      </form>
    </div>
  );
}

export default WatchlistPanel;

