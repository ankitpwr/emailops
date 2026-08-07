import "dotenv/config";
import express from "express";
import { changeStatusSchema, emailSchema } from "./lib/zod-schema";
import { queryQueue } from "./worker/classifier-worker";
import { prisma } from "./lib/prisma";
import cors from "cors";
const app = express();

app.use(express.json());
app.use(cors({ origin: [process.env.CLIENT_URL!] }));

app.post("/email/classify", async (req, res) => {
  try {
    const parsedData = emailSchema.safeParse(req.body);
    if (!parsedData.success) {
      return res.status(401).json({
        error: parsedData.error.issues[0]?.message,
      });
    }

    const ticket = await prisma.ticket.create({
      data: {
        emailId: parsedData.data.email,
        title: parsedData.data.title,
        body: parsedData.data.body,
      },
    });

    await queryQueue.add(
      "user-queury",
      {
        emailTitle: parsedData.data.title,
        emailBody: parsedData.data.body,
        emailId: parsedData.data.email,
        id: ticket.id,
      },
      {
        jobId: `email-${ticket.id}`,
      },
    );

    return res.status(200).json({
      message: "added email for classification",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
});

app.get("/tickets", async (req, res) => {
  try {
    const response = await prisma.ticket.findMany({
      select: {
        id: true,
        emailId: true,
        status: true,
        category: true,
        priority: true,
        createdAt: true,
      },
    });

    return res.status(200).json({
      data: response,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
});

app.get("/ticket/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!id || typeof id !== "string") {
      return res.status(400).json({
        error: "id is not present",
      });
    }

    const response = await prisma.ticket.findFirst({
      where: { id: id as string },
    });

    return res.status(200).json({
      data: response,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
});

app.patch("/ticket/status", async (req, res) => {
  try {
    const parsedData = changeStatusSchema.safeParse(req.body);
    if (!parsedData.success) {
      return res.status(401).json({
        error: parsedData.error.issues[0]?.message,
      });
    }

    const response = await prisma.ticket.update({
      where: { id: parsedData.data.id },
      data: {
        status: parsedData.data.status,
      },
    });

    return res.status(200).json({
      data: response,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
});

app.listen(3000, async () => {
  console.log("here we go...");
});
