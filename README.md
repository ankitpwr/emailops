# Email ops

An ticket intake system that receives a customer email (`title`, `body`, `email_id`), classifies it into a category and priority using an LLM, stores it, and notifies on-call staff for urgent tickets.

## Architecture

![System architecture](./assets/architecture.png)

**Flow:** a new email hits the API layer, which stores it immediately (so intake never blocks on the AI call) and drops its ID onto a queue. A background classification service picks the job up, calls an LLM to assign a category + priority, and writes the result back to the database using that ID. If the result is `urgent`, it's pushed to a notification queue for the on-call team. An admin dashboard reads directly from the database.

### What each part does

| Component                  | Responsibility                                                                                                                                                                    |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **API layer**              | Validates incoming email JSON, creates a `pending` ticket row, pushes the ticket ID to the queue, returns immediately.                                                            |
| **Queue**                  | Decouples ticket intake from classification (BullMQ + Redis).                                                                                                                     |
| **Classification service** | Worker that consumes the queue, fetches the ticket by ID, calls the LLM (via LangChain + Groq) with structured output to get `category` + `priority`, and updates the ticket row. |
| **Database**               | Postgres via Prisma. Single source of truth for ticket state.                                                                                                                     |
| **Admin dashboard**        | Frontend that lists tickets with category/priority/status and lets ops mark tickets resolved.                                                                                     |

## Categories chosen and why

- **LOCKER_MALFUNCTION** — covers hardware failures (door, lock, keypad, biometric), since these are urgent, physical, on-site issues distinct from anything software-related.
- **BILLING** — payment/subscription/charge issues, since these route to a different team (finance/ops) than technical support.
- **SECURITY_CONCERN** — unauthorized access or suspicious activity.
- **APP_BUG** — software/app bugs, error and issues.
- **GENERAL_INQUIRY** — general queries
- **COMPLAINT** — covers service/experience dissatisfaction

## What I'd improve

**Notification service is not implemented in this submission.** The architecture diagram shows where it fits, but no notification queue, worker, or delivery logic currently exists.

**What it's meant to do:** alert an on-call ops person the moment a ticket is classified as `urgent` .

**When it would trigger:** immediately after the classification worker writes `priority: URGENT` back to a ticket — the worker would push that ticket's ID onto a separate notification queue.

**Other things I'd add given more time:**

- Retry/backoff on classification job failures, and a visible `CLASSIFICATION_FAILED` state instead of a ticket silently staying `PENDING` forever.

- Deploying the worker as a separate always-on service rather than in-process with the API, so classification doesn't pause if the web service goes idle.

## Tools & technology

- **Runtime / package manager:** [Bun](https://bun.sh)
- **API:** Express + TypeScript
- **Validation:** Zod
- **Queue:** BullMQ, backed by Redis Cloud
- **LLM orchestration:** LangChain chosen for its simple, provider-agnostic interface for structured-output chat completions
- **Database:** PostgreSQL, via Prisma ORM.
- **Frontend:** React + Vite + Tailwind CSS + React Router

## Environment variables

Create a `.env` file in the backend root:

```dotenv
DATABASE_URL
GROQ_API_KEY
REDIS_URL
CLIENT_URL="http://localhost:5173"
```

## Running the project

**Backend:**

```bash
cd backend
bun install
bunx prisma migrate dev    # applies schema to your DATABASE_URL
bunx prisma generate
bun run dev
```

The API starts on `http://localhost:3000`.

**Frontend:**

```bash
cd client
bun install
bun run dev
```

The dashboard starts on `http://localhost:5173`.
