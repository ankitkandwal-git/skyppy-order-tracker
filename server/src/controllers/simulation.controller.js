import asyncHandler from "./asyncHandler.js";
import simulationService from "../services/simulation.service.js";

export const startSimulation = asyncHandler(async (req, res) => {
  const { orderId } = req.params;
  simulationService.startSimulation(orderId);
  res.json({
    message: `Simulation started for order ${orderId}`,
  });
});
