import express from 'express';

import cors from 'cors';
const PORT = process.env.PORT || 5000;
const app  = express();
import orderRoutes from './routes/orderRoutes.js'
import riderRoutes from './routes/riderRoutes.js'
import simulationRoutes from './routes/simulatorRoutes.js'
app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
    res.send("Skyapp backend running")
})
app.use('/orders',orderRoutes)
app.use('/orders',orderRoutes)
app.use('/orders',riderRoutes)
app.use('/simulate',simulationRoutes)
export default app;