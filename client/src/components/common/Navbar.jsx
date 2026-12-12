import { useEffect, useState } from "react";
import {
  FiMenu,
  FiMoon,
  FiSun,
  FiTruck,
  FiServer,
} from "react-icons/fi";

const SOCKET_STYLES = {
  connected: {
    text: "Connected",
    dot: "bg-emerald-500",
    pill: "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/60 dark:text-emerald-300",
  },
  reconnecting: {
    text: "Reconnecting",
    dot: "bg-amber-500 animate-pulse",
    pill: "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/60 dark:text-amber-300",
  },
  disconnected: {
    text: "Disconnected",
    dot: "bg-rose-500",
    pill: "bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/60 dark:text-rose-300",
  },
};

const Navbar = ({
  onToggleMobileMenu,
  darkMode,
  onToggleTheme,
  socketStatus,
  backendOnline,
}) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const sock = SOCKET_STYLES[socketStatus] || SOCKET_STYLES.disconnected;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
          >
            <FiMenu className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm shadow-blue-600/25">
              <FiTruck className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-base">
                Skyppy Order Tracker
              </span>
              <span className="hidden text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:block">
                Real-Time Logistics Console
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className={`hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset sm:inline-flex ${sock.pill}`}
            title={`Socket.IO: ${sock.text}`}
          >
            <span className={`h-2 w-2 rounded-full ${sock.dot}`} />
            <span>Socket: {sock.text}</span>
          </div>

          <div
            className={`hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset md:inline-flex ${
              backendOnline
                ? "bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-950/60 dark:text-blue-300"
                : "bg-slate-100 text-slate-600 ring-slate-600/20 dark:bg-slate-800 dark:text-slate-400"
            }`}
            title="Backend API Status"
          >
            <FiServer className="h-3.5 w-3.5" />
            <span>{backendOnline ? "API Online" : "API Checking"}</span>
          </div>

          <span className="hidden text-xs font-medium text-slate-500 dark:text-slate-400 xl:inline">
            {now.toLocaleString(undefined, {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </span>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {darkMode ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
          </button>

          <div
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-xs font-bold text-white shadow-sm ring-2 ring-white dark:ring-slate-900"
            title="Admin User"
          >
            AD
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
