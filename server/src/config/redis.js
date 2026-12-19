import { createClient } from "redis";

const redisUrl = process.env.REDIS_URL || "redis://localhost:6379"
const redisClient = createClient({
  url: redisUrl
});

console.log("Initializing Redis...");

redisClient.on("connect", () => {
  console.log("✅ Redis Connected");
});

redisClient.on("ready", () => {
  console.log("✅ Redis Ready");
});

redisClient.on("error", (err) => {
  console.error("❌ Redis Error:", err);
});

await redisClient.connect();

export default redisClient;