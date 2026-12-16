import {createClient} from 'redis';

const redisClient = createClient({
    url : 'redis://localhost:6379'
})

redisClient.on("connect",()=>{
    console.log("redis connected")
})

redisClient.on("error",()=>{
    console.log("redis not connected: ",err)
})

await redisClient.connect()

export default redisClient