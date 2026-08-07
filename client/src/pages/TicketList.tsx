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
    <div className="min-h-screen bg-[#0B0D12] text-[#E7E9EE]">
      <header className="border-b border-[#242836] px-6 py-4 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#6C8CFF]">
            Ops queue
          </p>
          <h1 className="text-lg font-semibold">Tickets</h1>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={load}
            className="text-sm text-[#8A90A3] hover:text-[#E7E9EE] transition-colors"
          >
            Refresh
          </button>
          <Link
            to="/"
            className="text-sm px-3 py-1.5 rounded-md bg-[#6C8CFF] text-[#0B0D12] font-medium hover:bg-[#87A0FF] transition-colors"
          >
            + New email
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {loading && <p className="text-sm text-[#8A90A3]">Loading tickets…</p>}

        {error && (
          <p className="text-sm text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-md px-3 py-2">
            {error}
          </p>
        )}

        {!loading && !error && tickets.length === 0 && (
          <div className="text-center py-16 border border-dashed border-[#242836] rounded-lg">
            <p className="text-[#8A90A3] text-sm mb-3">No tickets yet</p>
            <Link to="/" className="text-sm text-[#6C8CFF] hover:underline">
              Submit the first email →
            </Link>
          </div>
        )}

        <div className="space-y-2">
          {tickets.map((t) => (
            <Link
              key={t.id}
              to={`/ticket/${t.id}`}
              className="flex items-center gap-4 rounded-lg border border-[#242836] bg-[#14171F] hover:border-[#6C8CFF]/40 transition-colors overflow-hidden"
            >
              <span
                className={`self-stretch w-1 ${t.priority ? priorityRail[t.priority] : "bg-[#242836]"}`}
              />
              <div className="flex-1 min-w-0 py-3">
                <p className="text-sm font-medium truncate">{t.title}</p>
                <p className="text-xs text-[#8A90A3] font-mono truncate">
                  {t.emailId}
                </p>
              </div>
              <div className="hidden sm:block text-xs text-[#8A90A3] font-mono">
                {t.category ? formatLabel(t.category) : "—"}
              </div>
              {t.priority && (
                <span
                  className={`text-xs px-2 py-1 rounded-md border ${priorityStyles[t.priority]}`}
                >
                  {t.priority}
                </span>
              )}
              <span
                className={`text-xs px-2 py-1 rounded-md border mr-4 ${statusStyles[t.status]}`}
              >
                {formatLabel(t.status)}
              </span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
