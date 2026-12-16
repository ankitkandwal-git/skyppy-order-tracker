import { createClient } from "redis";

const redisClient = createClient({
  url: "redis://localhost:6379",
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