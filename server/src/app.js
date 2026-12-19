import express from "express";
import cors from "cors";
import corsOptions from "./config/cors.js";
import helmet from "helmet";
import rateLimiter from "./config/rateLimiter.js";
import orderRoutes from "./routes/order.routes.js";
import riderRoutes from "./routes/rider.routes.js";
import simulationRoutes from "./routes/simulation.routes.js";
import loggerMiddleware  from "./middleware/logger.middleware.js";
import errorMiddleware  from "./middleware/error.middleware.js";
import swaggerSpec from './config/swagger.js';
import swaggerUi from 'swagger-ui-express';
import healthRoutes from './routes/health.routes.js'
const app = express();

app.set("trust proxy", 1);

app.use(cors(corsOptions));
app.use(express.json());
app.use(helmet())
app.use(rateLimiter)

app.get("/", (req, res) => {
  res.send("Skyapp backend running");
});

app.use((req,res,next)=>{
  console.log(`Server handled by Backend ${process.env.PORT}`);
  next();
})




// Versioned API routes (v1)
app.use("/api/v1/orders", orderRoutes);
app.use("/api/v1/orders", riderRoutes);
app.use("/api/v1/simulate", simulationRoutes);
app.use("/api/v1/health",healthRoutes)
app.use(loggerMiddleware)
app.use('/api-docs',swaggerUi.serve,swaggerUi.setup(swaggerSpec))
app.use(errorMiddleware)
export default app;
