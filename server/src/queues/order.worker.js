import { Worker } from "bullmq";
import connection from "../config/bullmq.js";

const orderWorker = new Worker(
  "orderQueue",
  async (job) => {
    console.log("Processing:", job.data);
  },
  {
    connection,
  }
);

export default orderWorker;