import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchTicket, resolveTicket, type Ticket } from "../lib/api";
import { formatLabel, priorityStyles, statusStyles } from "../lib/ui";

export default function TicketDetail() {
  const { id } = useParams<{ id: string }>();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [resolving, setResolving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      setTicket(await fetchTicket(id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleResolve() {
    if (!id) return;
    setResolving(true);
    setError(null);
    try {
      setTicket(await resolveTicket(id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to resolve ticket");
    } finally {
      setResolving(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-300 font-googleSans selection:bg-blue-500/30">
      <header className="sticky top-0 z-10 backdrop-blur-md bg-[#09090b]/80 border-b border-zinc-800/80 px-6 py-4 flex items-center shadow-sm">
        <Link
          to="/tickets"
          className="group flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-all duration-300"
        >
          <span className="transform group-hover:-translate-x-1 transition-transform duration-300">
            ←
          </span>
          Back to tickets
        </Link>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12 flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* Loading Skeleton */}
        {loading && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl space-y-6 animate-pulse">
            <div className="h-4 w-24 bg-zinc-800 rounded-md"></div>
            <div className="h-8 w-3/4 bg-zinc-800 rounded-lg"></div>
            <div className="h-4 w-48 bg-zinc-800 rounded-md"></div>
            <div className="flex gap-2 pt-2">
              <div className="h-6 w-20 bg-zinc-800 rounded-full"></div>
              <div className="h-6 w-24 bg-zinc-800 rounded-full"></div>
            </div>
            <div className="h-32 w-full bg-zinc-800/50 rounded-2xl mt-6"></div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="animate-in fade-in slide-in-from-top-2 flex items-center gap-3 text-sm text-red-400 bg-red-950/30 border border-red-900/50 rounded-xl px-4 py-3 shadow-sm">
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

        {/* Ticket Content */}
        {ticket && !loading && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl space-y-8 animate-in fade-in zoom-in-95 duration-500">
            {/* Ticket Header Info */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-mono font-medium text-zinc-500 bg-zinc-950 px-2 py-1 rounded-md border border-zinc-800/60 inline-block">
                  ID: {ticket.id}
                </p>
                <p className="text-xs font-medium text-zinc-500">
                  {new Date(ticket.createdAt).toLocaleString(undefined, {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
              </div>
              <h1 className="text-2xl font-semibold text-zinc-100 leading-tight">
                {ticket.title}
              </h1>
              <p className="text-sm font-mono text-zinc-400 flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                {ticket.emailId}
              </p>
            </div>

            {/* Status & Priority Badges */}
            <div className="flex flex-wrap gap-2">
              <span
                className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border ${statusStyles[ticket.status]}`}
              >
                {formatLabel(ticket.status)}
              </span>

              {ticket.priority && (
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border ${priorityStyles[ticket.priority]}`}
                >
                  {ticket.priority} priority
                </span>
              )}

              {ticket.category ? (
                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border border-zinc-700 bg-zinc-800 text-zinc-300">
                  {formatLabel(ticket.category)}
                </span>
              ) : (
                ticket.status === "PENDING" && (
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-950/50 text-zinc-500 animate-pulse">
                    Classifying…
                  </span>
                )
              )}
            </div>

            {/* Message Body */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-inner relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500/50"></div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-zinc-600 mb-3">
                Message Content
              </p>
              <p className="text-sm text-zinc-300 whitespace-pre-wrap leading-relaxed">
                {ticket.body}
              </p>
            </div>

            {/* Action Footer */}
            {ticket.status !== "RESOLVED" && (
              <div className="pt-4 border-t border-zinc-800/50 flex justify-end">
                <button
                  onClick={handleResolve}
                  disabled={resolving}
                  className="flex justify-center items-center gap-2 rounded-xl bg-emerald-600/10 border border-emerald-500/30 text-emerald-400 font-medium text-sm px-6 py-3 hover:bg-emerald-500/20 hover:text-emerald-300 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 transition-all duration-200"
                >
                  {resolving ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-emerald-400"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Resolving Ticket...
                    </>
                  ) : (
                    <>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Mark as Resolved
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
