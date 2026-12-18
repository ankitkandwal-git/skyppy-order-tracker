import { Queue } from "bullmq";
import  connection from '../config/bullmq.js'


const orderQueue = new Queue("orderQueue", {
  connection,
});

export default orderQueue;