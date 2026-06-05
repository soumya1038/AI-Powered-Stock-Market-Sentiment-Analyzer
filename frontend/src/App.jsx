import { Activity, BarChart3, LogOut, Search } from "lucide-react";
import { useMemo, useState } from "react";

import AuthPanel from "./components/AuthPanel";
import StockWorkspace from "./components/StockWorkspace";
import WatchlistPanel from "./components/WatchlistPanel";
import { useAuth } from "./context/AuthContext";

function App() {
  const { logout, user } = useAuth();
  const [selectedTicker, setSelectedTicker] = useState("AAPL");
  const displayName = useMemo(() => user?.name?.split(" ")?.[0] || "Investor", [user]);

  if (!user) {
    return <AuthPanel />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-ink">
      <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1500px] items-center gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-md bg-brand text-white shadow-soft">
              <Activity size={22} />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-normal">Sentivest</h1>
              <p className="text-xs font-medium text-muted">AI market sentiment</p>
            </div>
          </div>

          <div className="hidden flex-1 justify-center lg:flex">
            <div className="flex w-full max-w-xl items-center gap-2 rounded-md border border-line bg-slate-50 px-3 py-2 text-sm text-muted">
              <Search size={16} />
              <span>Search stocks, companies, or ETFs</span>
            </div>
          </div>

          <nav className="ml-auto hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
            <a className="border-b-2 border-brand py-5 text-brand" href="#dashboard">
              Dashboard
            </a>
            <a className="py-5 hover:text-brand" href="#news">
              News
            </a>
            <a className="py-5 hover:text-brand" href="#watchlist">
              Watchlist
            </a>
          </nav>

          <div className="flex items-center gap-3 border-l border-line pl-4">
            <div className="hidden h-9 w-9 place-items-center rounded-full bg-emerald-100 text-sm font-bold text-brand sm:grid">
              {displayName.slice(0, 2).toUpperCase()}
            </div>
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold">{displayName}</p>
              <p className="text-xs text-muted">Signed in</p>
            </div>
            <button
              aria-label="Log out"
              className="grid h-9 w-9 place-items-center rounded-md border border-line text-muted transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              onClick={logout}
              type="button"
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1500px] gap-5 px-4 py-5 sm:px-6 xl:grid-cols-[320px_1fr]">
        <aside id="watchlist">
          <WatchlistPanel selectedTicker={selectedTicker} onSelectTicker={setSelectedTicker} />
        </aside>
        <section id="dashboard" className="min-w-0">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold text-brand">
                <BarChart3 size={16} />
                Market sentiment workspace
              </p>
              <h2 className="mt-1 text-3xl font-semibold tracking-normal">{selectedTicker}</h2>
            </div>
          </div>
          <StockWorkspace ticker={selectedTicker} />
        </section>
      </main>
    </div>
  );
}

export default App;

