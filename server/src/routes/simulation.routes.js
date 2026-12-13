import express from "express";
import { startSimulation } from "../controllers/simulation.controller.js";

const router = express.Router();

router.post("/:orderId", startSimulation);

export default router;
