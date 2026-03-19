import { useState } from "react";

export default function LoginView() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    // TODO: wire up auth
    console.log("Login submit", { email, password });
    window.alert("Submitted: " + email);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-[var(--background-light)] dark:bg-[var(--background-dark)]">
      <div className="w-full max-w-md rounded-xl border border-primary/15 bg-white/70 dark:bg-slate-900/70 dark:border-primary/20 backdrop-blur-xl shadow-2xl">
        <div className="px-8 py-10">
          <header className="flex items-start gap-4 mb-8">
            <span className="material-symbols-outlined text-4xl text-primary bg-primary/20 rounded-2xl p-2 shadow-sm">
              West Library
            </span>
            <div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100">West Library</h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Sign in to access your collection.
              </p>
            </div>
          </header>

          <form className="grid gap-4" onSubmit={handleSubmit}>
            <label className="group">
              <span className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">
                Email
              </span>
              <input
                className="w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-100"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@forest.com"
                required
              />
            </label>

            <label className="group">
              <span className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">
                Password
              </span>
              <input
                className="w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-100"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </label>

            <button
              className="w-full rounded-xl bg-gradient-to-r from-primary to-primary/90 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition transform hover:-translate-y-0.5 active:scale-[0.98]"
              type="submit"
            >
              Sign in
            </button>
          </form>

          <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <a href="#" className="font-semibold text-primary hover:underline">
              Forgot password?
            </a>
            <span className="text-slate-300 dark:text-slate-500">•</span>
            <a href="#" className="font-semibold text-primary hover:underline">
              Create account
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

