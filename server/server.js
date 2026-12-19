import "dotenv/config";
import app from "./src/app.js";
import pool from "./src/config/db.js";
import http from "http"
import './src/config/redis.js'
import {Server} from 'socket.io';
const PORT = Number(process.env.PORT) || 5000;
const server = http.createServer(app);
import {initialSocket} from './src/socket/socket.js'
import logger from './src/config/logger.js'
import './src/queues/order.worker.js'

pool.query("SELECT NOW()")
  .then(() => {
    logger.info("PostgreSQL connected");
  })
  .catch((err) => {
    logger.error(
      { error: err.message, stack: err.stack },
      "PostgreSQL connection failed"
    );
  });

const io = new Server(server,{
  cors:{
    origin: "*",
    methods:["GET","POST","PATCH"]
  }
});
initialSocket(io)

server.on("error", (err) => {
  logger.error(
    { error: err.message, port: PORT },
    "HTTP server failed to bind"
  );
  process.exit(1);
});

server.listen(PORT, "0.0.0.0", () => {
  const addr = server.address();
  logger.info(
    { port: addr?.port, address: addr?.address },
    `Server running on port ${PORT}`
  );
});

io.on("connection", (socket) => {
  logger.info({ socketId: socket.id }, "Client connected");
  socket.on("disconnect", () => {
    logger.info({ socketId: socket.id }, "Client disconnected");
  });
}); 