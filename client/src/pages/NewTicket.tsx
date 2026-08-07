import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createTicket } from "../lib/api";

const EXAMPLES = [
  {
    label: "Locker malfunction",
    title: "Locker won't open — stuck outside",
    email: "resident.raj@example.com",
    body: "My locker code isn't opening the door, I've tried three times and I'm stuck outside the locker room with an urgent document I need.",
  },
  {
    label: "Security concern",
    title: "Unauthorized locker access at 2 AM",
    email: "resident.meera@example.com",
    body: "I got a notification that my locker was opened at 2 AM but I never opened it. I'm worried someone else accessed it without my permission.",
  },
  {
    label: "Billing issue",
    title: "Charged twice for locker rental",
    email: "resident.arjun@example.com",
    body: "I noticed I was billed twice this month for the same locker subscription. Can you please refund the duplicate charge?",
  },
  {
    label: "General inquiry",
    title: "What are the locker room hours?",
    email: "resident.priya@example.com",
    body: "Hi, I just wanted to check what time the locker room opens and closes on weekends.",
  },
];

export default function NewTicket() {
  const [title, setTitle] = useState("");
  const [email, setEmail] = useState("");
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  function fillExample(ex: (typeof EXAMPLES)[number]) {
    setTitle(ex.title);
    setEmail(ex.email);
    setBody(ex.body);
    setError(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await createTicket({ title, email, body });
      navigate(res.ticket_id ? `/ticket/${res.ticket_id}` : "/tickets");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  const canSubmit = title.trim() && email.trim() && body.trim() && !submitting;

  return (
    <div className="min-h-screen bg-[#0B0D12] text-[#E7E9EE]">
      <header className="border-b border-[#242836] px-6 py-4 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#6C8CFF]">
            Ticket intake
          </p>
          <h1 className="text-lg font-semibold">Submit a resident email</h1>
        </div>
        <Link
          to="/tickets"
          className="text-sm text-[#8A90A3] hover:text-[#E7E9EE] transition-colors"
        >
          View all tickets →
        </Link>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-10">
        <div className="mb-8">
          <p className="text-sm text-[#8A90A3] mb-3">Quick-fill a test email</p>
          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map((ex) => (
              <button
                key={ex.label}
                type="button"
                onClick={() => fillExample(ex)}
                className="text-sm px-3 py-1.5 rounded-md border border-[#242836] bg-[#14171F] text-[#C4C9D4] hover:border-[#6C8CFF]/50 hover:text-[#E7E9EE] transition-colors"
              >
                {ex.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              className="block text-sm text-[#8A90A3] mb-1.5"
              htmlFor="title"
            >
              Subject
            </label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Locker won't open"
              className="w-full rounded-md bg-[#14171F] border border-[#242836] px-3 py-2.5 text-sm placeholder:text-[#4B5063] focus:outline-none focus:ring-2 focus:ring-[#6C8CFF]/40 focus:border-[#6C8CFF]/50"
            />
          </div>

          <div>
            <label
              className="block text-sm text-[#8A90A3] mb-1.5"
              htmlFor="email"
            >
              Resident email
            </label>
            <input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="resident@example.com"
              className="w-full rounded-md bg-[#14171F] border border-[#242836] px-3 py-2.5 text-sm font-mono placeholder:text-[#4B5063] focus:outline-none focus:ring-2 focus:ring-[#6C8CFF]/40 focus:border-[#6C8CFF]/50"
            />
          </div>

          <div>
            <label
              className="block text-sm text-[#8A90A3] mb-1.5"
              htmlFor="body"
            >
              Message
            </label>
            <textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={6}
              placeholder="Describe the issue..."
              className="w-full rounded-md bg-[#14171F] border border-[#242836] px-3 py-2.5 text-sm placeholder:text-[#4B5063] focus:outline-none focus:ring-2 focus:ring-[#6C8CFF]/40 focus:border-[#6C8CFF]/50 resize-none"
            />
          </div>

          {error && (
            <p className="text-sm text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-md px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={!canSubmit}
            className="w-full rounded-md bg-[#6C8CFF] text-[#0B0D12] font-medium text-sm py-2.5 hover:bg-[#87A0FF] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {submitting ? "Submitting…" : "Submit email"}
          </button>
        </form>
      </main>
    </div>
  );
}
