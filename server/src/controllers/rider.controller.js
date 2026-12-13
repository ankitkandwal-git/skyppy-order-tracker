import riderService from "../services/rider.service.js";

export const updateRiderLocation = async (req, res) => {
  try {
    const { id } = req.params;
    const { latitude, longitide, longitude } = req.body;
    const location = await riderService.updateRiderLocation(
      id,
      latitude,
      longitude ?? longitide
    );
    res.status(201).json(location);
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message });
  }
};

export const getRiderLocation = async (req, res) => {
  try {
    const { id } = req.params;
    const location = await riderService.getRiderLocation(id);
    res.status(200).json(location);
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message });
  }
};
