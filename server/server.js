import "dotenv/config";
import app from "./src/app.js";
import pool from "./src/config/db.js";
import http from "http"
import './src/config/redis.js'
import {Server} from 'socket.io';
const PORT = process.env.PORT || 5000;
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

server.listen(PORT,()=>{
  logger.info(`Server running on port ${PORT}`);  
})

io.on("connection", (socket) => {
  logger.info({ socketId: socket.id }, "Client connected");
  socket.on("disconnect", () => {
    logger.info({ socketId: socket.id }, "Client disconnected");
  });
}); 