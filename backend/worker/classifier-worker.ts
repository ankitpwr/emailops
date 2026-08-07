import { Queue } from "bullmq";
import { redisClient } from "../lib/redis";
import { Worker } from "bullmq";
import { prisma } from "../lib/prisma";
import { startClassifier } from "../classifier/agent";

export const queryQueue = new Queue("user-query-queue", {
  connection: redisClient as any,
  defaultJobOptions: { removeOnComplete: 10, removeOnFail: 10 },
});

const queryWorker = new Worker(
  "user-query-queue",
  async (job) => {
    console.log("worker picked the job");
    const response = await startClassifier(
      job.data["emailId"],
      job.data["emailTitle"],
      job.data["emailBody"],
      job.data["id"],
    );

    if (response.success) {
      await prisma.ticket.update({
        where: { id: response.id },
        data: {
          priority: response.priority,
          category: response.category,
        },
      });
    }
  },
  { connection: redisClient as any, concurrency: 2 },
);

queryWorker.on("completed", (job) => {
  console.log(`${job.id} has completed!`);
});
queryWorker.on("failed", (job, err) => {
  console.log(`${err.message}`);
});
