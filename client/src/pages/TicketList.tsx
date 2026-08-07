import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchTickets, type Ticket } from "../lib/api";
import {
  formatLabel,
  priorityRail,
  priorityStyles,
  statusStyles,
} from "../lib/ui";

export default function TicketList() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTickets();
      setTickets(
        [...data].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-300 font-googleSans selection:bg-blue-500/30">
      <header className="sticky top-0 z-10 backdrop-blur-md bg-[#09090b]/80 border-b border-zinc-800/80 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-medium text-zinc-100">Email ops</h1>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={load}
            disabled={loading}
            className="group flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors disabled:opacity-50"
          >
            <svg
              className={`w-4 h-4 transition-transform duration-500 ${loading ? "animate-spin text-blue-500" : "group-hover:rotate-180"}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl bg-blue-600 text-white font-medium text-sm px-4 py-2 hover:bg-blue-500 active:scale-[0.98] transition-all duration-200 shadow-md shadow-blue-900/20"
          >
            <span>+</span> New email
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* Loading Skeleton */}
        {loading && tickets.length === 0 && (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="flex items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 animate-pulse"
              >
                <div className="w-1 h-10 bg-zinc-800 rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-zinc-800 rounded w-1/3"></div>
                  <div className="h-3 bg-zinc-800 rounded w-1/4"></div>
                </div>
                <div className="hidden sm:block h-6 w-24 bg-zinc-800 rounded-full"></div>
                <div className="h-6 w-20 bg-zinc-800 rounded-full"></div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="animate-in fade-in slide-in-from-top-2 flex items-center gap-3 text-sm text-red-400 bg-red-950/30 border border-red-900/50 rounded-xl px-4 py-3 mb-6 shadow-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 shrink-0"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && tickets.length === 0 && (
          <div className="text-center py-20 border-2 border-dashed border-zinc-800/80 bg-zinc-900/20 rounded-3xl animate-in zoom-in-95 duration-500">
            <div className="w-16 h-16 mx-auto bg-zinc-900 rounded-full flex items-center justify-center mb-4 border border-zinc-800">
              <svg
                className="w-8 h-8 text-zinc-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
            </div>
            <p className="text-zinc-400 text-sm font-medium mb-4">
              No tickets in the queue
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors group"
            >
              Submit the first email
              <span className="transform group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </Link>
          </div>
        )}

        {/* List of Tickets */}
        <div className="space-y-3">
          {tickets.map((t) => (
            <Link
              key={t.id}
              to={`/ticket/${t.id}`}
              className="group flex items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/80 hover:bg-zinc-900 hover:border-blue-500/40 transition-all duration-300 overflow-hidden shadow-sm hover:shadow-md hover:shadow-blue-900/10 pr-4"
            >
              {/* Priority Rail Marker */}
              <span
                className={`self-stretch w-1.5 transition-colors duration-300 ${t.priority ? priorityRail[t.priority] : "bg-zinc-800 group-hover:bg-zinc-700"}`}
              />

              {/* Main Info */}
              <div className="flex-1 min-w-0 py-4">
                <p className="text-sm font-medium text-zinc-200 truncate mb-1 group-hover:text-blue-100 transition-colors">
                  {t.title}
                </p>
                <p className="text-xs text-zinc-500 font-mono truncate flex items-center gap-1.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3.5 w-3.5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  {t.emailId}
                </p>
              </div>

              {/* Category Label */}
              <div className="hidden sm:block text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                {t.category ? formatLabel(t.category) : "—"}
              </div>

              {/* Priority Badge */}
              {t.priority && (
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${priorityStyles[t.priority]}`}
                >
                  {t.priority}
                </span>
              )}

              {/* Status Badge */}
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${statusStyles[t.status]}`}
              >
                {formatLabel(t.status)}
              </span>

              {/* Chevron Arrow */}
              <div className="text-zinc-600 group-hover:text-zinc-400 group-hover:translate-x-1 transition-all duration-300 hidden sm:block ml-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
