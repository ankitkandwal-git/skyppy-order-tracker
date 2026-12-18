import {Worker} from 'bullmq'

const orderWorker = new Worker(
    "orderQueue",
    async(job) =>{
        console.log("Processing job: ",job.name )
        console.log("Data: ",job.data)

        // simulate work
        await new Promise((resolve)=>setTimeout(resolve,3000));
        console.log(`Order ${job.data.orderId} processed`)
    },
    {
        connection:{
            host: '127.0.0.1',
            port: 6379,
        }
    }
);

export default orderWorker;