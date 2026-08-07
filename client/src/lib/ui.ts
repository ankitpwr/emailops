import type { Priority, Status } from "./api";

export function formatLabel(value: string) {
  return value
    .toLowerCase()
    .split("_")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

export const priorityStyles: Record<Priority, string> = {
  URGENT: "text-rose-300 bg-rose-500/10 border-rose-500/30",
  HIGH: "text-orange-300 bg-orange-500/10 border-orange-500/30",
  MEDIUM: "text-amber-300 bg-amber-500/10 border-amber-500/30",
  LOW: "text-slate-300 bg-slate-500/10 border-slate-500/30",
};

export const priorityRail: Record<Priority, string> = {
  URGENT: "bg-rose-500",
  HIGH: "bg-orange-500",
  MEDIUM: "bg-amber-500",
  LOW: "bg-slate-500",
};

export const statusStyles: Record<Status, string> = {
  PENDING: "text-slate-300 bg-slate-500/10 border-slate-500/30",
  CLASSIFIED: "text-indigo-300 bg-indigo-500/10 border-indigo-500/30",
  CLASSIFICATION_FAILED: "text-rose-300 bg-rose-500/10 border-rose-500/30",
  RESOLVED: "text-emerald-300 bg-emerald-500/10 border-emerald-500/30",
};
