export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export type Category =
  | "LOCKER_MALFUNCTION"
  | "ACCESS_REQUEST"
  | "BILLING"
  | "SECURITY_CONCERN"
  | "APP_BUG"
  | "GENERAL_INQUIRY"
  | "COMPLAINT";

export type Priority = "URGENT" | "HIGH" | "MEDIUM" | "LOW";

export type Status =
  | "PENDING"
  | "CLASSIFIED"
  | "CLASSIFICATION_FAILED"
  | "RESOLVED";

export interface Ticket {
  id: string;
  emailId: string;
  title: string;
  body: string;
  category: Category | null;
  priority: Priority | null;
  status: Status;
  createdAt: string;
  updatedAt?: string;
}

async function handle<T>(res: Response): Promise<T> {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || "Something went wrong");
  }
  return data;
}

export async function createTicket(payload: {
  title: string;
  email: string;
  body: string;
}) {
  const res = await fetch(`${API_URL}/email/classify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  // NOTE: the backend currently only returns { message }, not the created
  // ticket's id. If you add `ticket_id: ticket.id` to the /email/classify
  // response, this will let the form redirect straight to the new ticket.
  return handle<{ message: string; ticket_id?: string }>(res);
}

export async function fetchTickets() {
  const res = await fetch(`${API_URL}/tickets`);
  const data = await handle<{ data: Ticket[] }>(res);
  return data.data;
}

export async function fetchTicket(id: string) {
  const res = await fetch(`${API_URL}/ticket/${id}`);
  const data = await handle<{ data: Ticket | null }>(res);
  if (!data.data) throw new Error("Ticket not found");
  return data.data;
}

export async function resolveTicket(id: string) {
  const res = await fetch(`${API_URL}/ticket/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, status: "RESOLVED" }),
  });
  const data = await handle<{ data: Ticket }>(res);
  return data.data;
}
