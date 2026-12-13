import { ORDER_STATUS } from "../constants/orderStatus.js";

const transition = {
  [ORDER_STATUS.PLACED]: [ORDER_STATUS.ACCEPTED],
  [ORDER_STATUS.ACCEPTED]: [ORDER_STATUS.PICKED_UP],
  [ORDER_STATUS.PICKED_UP]: [ORDER_STATUS.DELIVERED],
  [ORDER_STATUS.DELIVERED]: [],
};

const isValidateTransition = (currentStatus, nextStatus) => {
  return Boolean(transition[currentStatus]?.includes(nextStatus));
};

export { transition, isValidateTransition };
