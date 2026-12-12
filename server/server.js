import "dotenv/config";
import app from "./src/app.js";
import pool from "./src/config/db.js";
import http from "http"
import {Server} from 'socket.io';
const PORT = process.env.PORT || 5000;
const server = http.createServer(app);
import {initialSocket} from './src/socket/socket.js'
pool.query("SELECT NOW()")
  .then(() => {
    console.log("PostgreSQL connected");
  })
  .catch((err) => {
    console.log(err.message);
  });

const io = new Server(server,{
  cors:{
    origin: "*",
    methods:["GET","POST","PATCH"]
  }
});
initialSocket(io)

server.listen(PORT,()=>{
  console.log(`Server running at ${PORT}`)
})

io.on("connection",(socket)=>{
   console.log("Client Connected",socket.id);
   socket.on("disconnect",()=>{
    console.log("Client Disconnected",socket.id)
   })
})