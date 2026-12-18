import { Queue } from "bullmq";
import  connection from './src/config/bullmq.js'


const orderQueue = new Queue("orderQueue", {
  connection,
});

export default orderQueue;