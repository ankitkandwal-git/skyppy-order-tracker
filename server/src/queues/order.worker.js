import { Worker } from "bullmq";

const connection = {
  host: "127.0.0.1",
  port: 6379,
  maxRetriesPerRequest: null,
};

const orderWorker = new Worker(
  "orderQueue",
  async (job) => {
    console.log("📦 Processing Job:", job.name);
    console.log("📄 Data:", job.data);

    await new Promise((resolve) => setTimeout(resolve, 3000));

    console.log(`✅ Order ${job.data.orderId} processed`);
  },
  {
    connection,
  }
);

export default orderWorker;