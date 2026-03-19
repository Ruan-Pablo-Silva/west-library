import { useState } from "react";

export default function LoginView() {
  const [cardNumber, setCardNumber] = useState("");
  const [pin, setPin] = useState("");
  const [remember, setRemember] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    // TODO: wire up auth
    console.log("Login submit", { cardNumber, pin, remember });
    window.alert(`Signing in with card: ${cardNumber}`);
  };

  return (
    <div className="bg-background text-on-background font-body min-h-screen flex flex-col selection:bg-primary-container selection:text-on-primary">
      <header className="fixed top-0 w-full z-50 bg-[#fcffdc]/80 dark:bg-stone-900/80 backdrop-blur-xl shadow-sm">
        <div className="flex justify-between items-center px-8 py-4 max-w-full">
          <div className="text-2xl font-serif italic text-emerald-900 dark:text-emerald-50">
            The Modern Archivist
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a className="text-stone-600 dark:text-stone-400 font-medium hover:text-emerald-700 transition-colors duration-300" href="#">
              Collections
            </a>
            <a className="text-stone-600 dark:text-stone-400 font-medium hover:text-emerald-700 transition-colors duration-300" href="#">
              Archives
            </a>
            <a className="text-stone-600 dark:text-stone-400 font-medium hover:text-emerald-700 transition-colors duration-300" href="#">
              Reading Room
            </a>
          </nav>
          <div className="flex items-center gap-4 text-emerald-900 dark:text-emerald-100">
            <button className="material-symbols-outlined text-2xl" type="button">
              account_circle
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center px-6 pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 library-glow opacity-20 pointer-events-none" />

        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-8 hidden lg:block">
            <h1 className="text-7xl font-headline text-on-surface leading-tight">
              Return to the <br />
              <span className="serif-italic text-primary">Quiet Sanctuary</span>
            </h1>
            <p className="text-xl text-on-surface-variant max-w-lg font-body leading-relaxed">
              Welcome back to your curated digital workspace. Access your personal archives, renew your current reads, and explore new acquisitions from our global collection.
            </p>
            <div className="flex gap-6 items-center pt-8">
              <div className="w-24 h-32 bg-surface-variant rounded shadow-sm flex items-center justify-center">
                <span className="material-symbols-outlined text-outline-variant text-4xl">menu_book</span>
              </div>
              <div className="w-24 h-32 bg-surface-dim rounded shadow-sm flex items-center justify-center">
                <span className="material-symbols-outlined text-outline-variant text-4xl">auto_stories</span>
              </div>
              <div className="w-24 h-32 bg-surface-variant rounded shadow-sm flex items-center justify-center">
                <span className="material-symbols-outlined text-outline-variant text-4xl">import_contacts</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md bg-surface-container-lowest rounded-xl p-10 shadow-[0_8px_32px_rgba(56,56,49,0.06)] border border-outline-variant/10">
              <div className="mb-10 lg:hidden">
                <h2 className="text-4xl font-headline text-on-surface mb-2">Welcome Back</h2>
                <p className="text-on-surface-variant">Sign in to manage your collection.</p>
              </div>
              <div className="hidden lg:block mb-10">
                <h2 className="text-3xl font-headline text-on-surface mb-2">Sign In</h2>
                <div className="w-12 h-1 bg-primary-dim/20 rounded-full" />
              </div>

              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="text-sm font-label font-semibold text-on-surface-variant uppercase tracking-wider" htmlFor="card-number">
                    Library Card Number
                  </label>
                  <input
                    className="w-full input-soft-entry py-4 px-2 font-body text-on-surface placeholder:text-outline-variant"
                    id="card-number"
                    placeholder="Enter card number"
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-label font-semibold text-on-surface-variant uppercase tracking-wider" htmlFor="pin">
                    Pin
                  </label>
                  <input
                    className="w-full input-soft-entry py-4 px-2 font-body text-on-surface placeholder:text-outline-variant"
                    id="pin"
                    placeholder="Enter your secret PIN"
                    type="password"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    required
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      className="h-4 w-4 text-primary border-outline-variant rounded focus:ring-primary-dim bg-surface-container-high"
                      id="remember"
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                    />
                    <label className="ml-2 block text-sm text-on-surface-variant font-body" htmlFor="remember">
                      Keep me signed in
                    </label>
                  </div>
                  <a className="text-sm text-secondary font-medium hover:text-primary transition-colors" href="#">
                    Forgot my PIN
                  </a>
                </div>

                <button
                  className="w-full bg-gradient-to-b from-primary to-primary-dim text-on-primary py-4 rounded-lg font-label font-bold text-lg shadow-md hover:opacity-90 transition-all active:scale-[0.98]"
                  type="submit"
                >
                  Log In
                </button>
              </form>

              <div className="mt-10 pt-8 border-t border-outline-variant/10 text-center">
                <p className="text-on-surface-variant text-sm font-body">
                  Don't have a library card yet?
                  <a className="text-tertiary font-bold hover:underline ml-1" href="#">
                    Request Digital Access
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full mt-auto py-12 px-8 bg-[#f6f4eb] dark:bg-stone-800">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start max-w-7xl mx-auto">
          <div className="space-y-2">
            <span className="text-stone-700 dark:text-stone-300 font-label text-sm uppercase tracking-widest font-bold">Contact</span>
            <p className="text-stone-500 dark:text-stone-400 text-sm">Hours: 9AM - 8PM</p>
            <p className="text-stone-500 dark:text-stone-400 text-sm">Contact: (555) 012-3456</p>
          </div>
          <div className="space-y-2">
            <span className="text-stone-700 dark:text-stone-300 font-label text-sm uppercase tracking-widest font-bold">Support</span>
            <p>
              <a className="text-stone-500 dark:text-stone-400 text-sm hover:text-emerald-700 transition-colors" href="#">
                Privacy Policy
              </a>
            </p>
            <p>
              <a className="text-stone-500 dark:text-stone-400 text-sm hover:text-emerald-700 transition-colors" href="#">
                Terms of Service
              </a>
            </p>
          </div>
          <div className="md:text-right">
            <p className="text-stone-500 dark:text-stone-400 text-sm">© 2024 The Modern Archivist Library. All Rights Reserved.</p>
            <div className="mt-4 flex md:justify-end gap-4 text-stone-400">
              <span className="material-symbols-outlined text-xl">local_library</span>
              <span className="material-symbols-outlined text-xl">public</span>
              <span className="material-symbols-outlined text-xl">diversity_3</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

