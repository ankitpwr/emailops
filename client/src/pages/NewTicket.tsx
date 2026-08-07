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
    <div className="min-h-screen bg-[#09090b] text-zinc-300 font-googleSans selection:bg-blue-500/30">
      {/* Header with glassmorphism */}
      <header className="sticky top-0 z-10 backdrop-blur-md bg-[#09090b]/80 border-b border-zinc-800/80 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-medium text-zinc-100">Email ops</h1>
        </div>
        <Link
          to="/tickets"
          className="group flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-all duration-300"
        >
          View all tickets
          <span className="transform group-hover:translate-x-1 transition-transform duration-300">
            →
          </span>
        </Link>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12 flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* Quick-fill Section */}
        <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-6 shadow-sm">
          <p className="text-sm font-medium text-zinc-400 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
            Quick-fill a test email
          </p>
          <div className="flex flex-wrap gap-3">
            {EXAMPLES.map((ex) => (
              <button
                key={ex.label}
                type="button"
                onClick={() => fillExample(ex)}
                className="text-xs font-medium px-4 py-2 rounded-full border border-zinc-800 bg-zinc-950/50 text-zinc-300 hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-100 active:scale-95 transition-all duration-200"
              >
                {ex.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Form Card */}
        <form
          onSubmit={handleSubmit}
          className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl space-y-6"
        >
          <div className="space-y-2 group">
            <label
              className="block text-sm font-medium text-zinc-400 group-focus-within:text-blue-400 transition-colors"
              htmlFor="title"
            >
              Subject
            </label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Locker won't open"
              className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 shadow-inner"
            />
          </div>

          <div className="space-y-2 group">
            <label
              className="block text-sm font-medium text-zinc-400 group-focus-within:text-blue-400 transition-colors"
              htmlFor="email"
            >
              Resident email
            </label>
            <input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="resident@example.com"
              className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-4 py-3 text-sm font-mono text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 shadow-inner"
            />
          </div>

          <div className="space-y-2 group">
            <label
              className="block text-sm font-medium text-zinc-400 group-focus-within:text-blue-400 transition-colors"
              htmlFor="body"
            >
              Message
            </label>
            <textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={6}
              placeholder="Describe the issue in detail..."
              className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none transition-all duration-300 shadow-inner"
            />
          </div>

          {error && (
            <div className="animate-in fade-in slide-in-from-top-2 flex items-center gap-3 text-sm text-red-400 bg-red-950/30 border border-red-900/50 rounded-xl px-4 py-3">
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

          <div className="pt-4">
            <button
              type="submit"
              disabled={!canSubmit}
              className="w-full flex justify-center items-center gap-2 rounded-xl bg-blue-600 text-white font-medium text-sm px-4 py-3.5 hover:bg-blue-500 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2 focus:ring-offset-zinc-900 transition-all duration-200 shadow-lg shadow-blue-900/20"
            >
              {submitting ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                  Submitting Ticket...
                </>
              ) : (
                "Submit Ticket"
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
