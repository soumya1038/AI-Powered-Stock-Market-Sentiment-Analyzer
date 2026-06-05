import { Activity, Lock, Mail, User } from "lucide-react";
import { useState } from "react";

import { useAuth } from "../context/AuthContext";

function AuthPanel() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isRegister = mode === "register";

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isRegister) {
        await register(form);
      } else {
        await login({ email: form.email, password: form.password });
      }
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4 py-10 text-ink">
      <div className="w-full max-w-md rounded-md border border-line bg-white p-7 shadow-soft">
        <div className="mb-7 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-md bg-brand text-white">
            <Activity size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-normal">Sentivest</h1>
            <p className="text-sm text-muted">Stock sentiment dashboard</p>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-2 rounded-md border border-line bg-slate-50 p-1 text-sm font-semibold">
          <button
            className={`rounded px-3 py-2 ${!isRegister ? "bg-white text-brand shadow-sm" : "text-muted"}`}
            onClick={() => setMode("login")}
            type="button"
          >
            Login
          </button>
          <button
            className={`rounded px-3 py-2 ${isRegister ? "bg-white text-brand shadow-sm" : "text-muted"}`}
            onClick={() => setMode("register")}
            type="button"
          >
            Register
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {isRegister ? (
            <label className="block">
              <span className="mb-1 block text-sm font-semibold">Name</span>
              <span className="flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2">
                <User size={16} className="text-muted" />
                <input
                  className="w-full bg-transparent text-sm outline-none"
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  required
                  type="text"
                  value={form.name}
                />
              </span>
            </label>
          ) : null}

          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Email</span>
            <span className="flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2">
              <Mail size={16} className="text-muted" />
              <input
                className="w-full bg-transparent text-sm outline-none"
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                required
                type="email"
                value={form.email}
              />
            </span>
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Password</span>
            <span className="flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2">
              <Lock size={16} className="text-muted" />
              <input
                className="w-full bg-transparent text-sm outline-none"
                minLength={8}
                onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                required
                type="password"
                value={form.password}
              />
            </span>
          </label>

          {error ? <p className="rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p> : null}

          <button
            className="w-full rounded-md bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:bg-brandDark disabled:cursor-not-allowed disabled:opacity-60"
            disabled={loading}
            type="submit"
          >
            {loading ? "Please wait" : isRegister ? "Create account" : "Login"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default AuthPanel;

