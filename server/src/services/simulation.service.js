import riderRepository from "../repositories/rider.repository.js";
import SocketService from "./socket.service.js";

const startSimulation = (orderId) => {
  let latitude = 28.6139;
  let longitude = 77.209;

  const interval = setInterval(async () => {
    latitude += 0.0005;
    longitude += 0.0005;

    const locationSave = await riderRepository.saveLocation(
      orderId,
      latitude,
      longitude
    );

    SocketService.emitLocationUpdated({
      orderId,
      longitude,
      latitude,
      updatedAt: locationSave.updated_at,
    });
  }, 2000);

  return interval;
};

export default {
  startSimulation,
};
