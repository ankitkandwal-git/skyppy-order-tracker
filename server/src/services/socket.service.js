import { getIo } from "../socket/socket.js";

const emitLocationUpdated = (payload) => {
  const io = getIo();
  io.emit("locationUpdated", payload);
};

const emitOrderStatusUpdated = (payload) => {
  const io = getIo();
  io.emit("orderStatusUpdated", payload);
};

export default {
  emitLocationUpdated,
  emitOrderStatusUpdated,
};
