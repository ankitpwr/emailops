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
    <div className="min-h-screen bg-[#0B0D12] text-[#E7E9EE]">
      <header className="border-b border-[#242836] px-6 py-4">
        <Link
          to="/tickets"
          className="text-sm text-[#8A90A3] hover:text-[#E7E9EE] transition-colors"
        >
          ← Back to tickets
        </Link>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-10">
        {loading && <p className="text-sm text-[#8A90A3]">Loading ticket…</p>}

        {error && (
          <p className="text-sm text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-md px-3 py-2 mb-6">
            {error}
          </p>
        )}

        {ticket && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-mono text-[#4B5063] mb-2">
                {ticket.id}
              </p>
              <h1 className="text-xl font-semibold mb-1">{ticket.title}</h1>
              <p className="text-sm text-[#8A90A3] font-mono">
                {ticket.emailId}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <span
                className={`text-xs px-2.5 py-1 rounded-md border ${statusStyles[ticket.status]}`}
              >
                {formatLabel(ticket.status)}
              </span>
              {ticket.priority && (
                <span
                  className={`text-xs px-2.5 py-1 rounded-md border ${priorityStyles[ticket.priority]}`}
                >
                  {ticket.priority} priority
                </span>
              )}
              {ticket.category ? (
                <span className="text-xs px-2.5 py-1 rounded-md border border-[#242836] bg-[#14171F] text-[#C4C9D4]">
                  {formatLabel(ticket.category)}
                </span>
              ) : (
                ticket.status === "PENDING" && (
                  <span className="text-xs px-2.5 py-1 rounded-md border border-[#242836] text-[#8A90A3]">
                    Classifying…
                  </span>
                )
              )}
            </div>

            <div className="rounded-lg border border-[#242836] bg-[#14171F] p-4">
              <p className="text-xs uppercase tracking-widest text-[#4B5063] mb-2">
                Message
              </p>
              <p className="text-sm text-[#C4C9D4] whitespace-pre-wrap leading-relaxed">
                {ticket.body}
              </p>
            </div>

            <p className="text-xs text-[#4B5063]">
              Received {new Date(ticket.createdAt).toLocaleString()}
            </p>

            {ticket.status !== "RESOLVED" && (
              <button
                onClick={handleResolve}
                disabled={resolving}
                className="rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm px-4 py-2 hover:bg-emerald-500/20 disabled:opacity-40 transition-colors"
              >
                {resolving ? "Resolving…" : "Mark as resolved"}
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
