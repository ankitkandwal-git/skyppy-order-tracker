import asyncHandler from "./asyncHandler.js";
import riderService from "../services/rider.service.js";

export const updateRiderLocation = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { latitude, longitide, longitude } = req.body;
  const location = await riderService.updateRiderLocation(
    id,
    latitude,
    longitude ?? longitide
  );
  res.status(201).json(location);
});

export const getRiderLocation = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const location = await riderService.getRiderLocation(id);
  res.status(200).json(location);
});
