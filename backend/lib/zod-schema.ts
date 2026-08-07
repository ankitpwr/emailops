import { z } from "zod";

export const emailSchema = z.object({
  title: z.string({ message: "email title is not present" }),
  body: z.string({ message: "email body is not present" }),
  email: z.email({ message: "Invalid email" }),
});

export const changeStatusSchema = z.object({
  status: z.enum(
    ["PENDING", "CLASSIFIED", "CLASSIFICATION_FAILED", "RESOLVED"],
    { message: "invalid status" },
  ),
  id: z.string({ message: "ticket id must be present" }),
});

export const classifierResponseSchema = z.object({
  Category: z
    .enum([
      "LOCKER_MALFUNCTION",
      "ACCESS_REQUEST",
      "BILLING",
      "SECURITY_CONCERN",
      "APP_BUG",
      "GENERAL_INQUIRY",
      "COMPLAINT",
    ])
    .describe("Category of a given email"),

  priority: z
    .enum(["URGENT", "HIGH", "MEDIUM", "LOW"])
    .describe("Priority of emails"),
});
