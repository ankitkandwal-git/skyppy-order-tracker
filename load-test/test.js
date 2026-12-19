import http from "k6/http";
import { check } from "k6";

export const options = {
  vus: 10,
  duration: "10s",
};

export default function () {
  const res = http.get("http://localhost:8080/api/v1/orders");

  if (res.status !== 200 && __ITER === 0 && __VU === 1) {
    console.log("STATUS:", res.status, "BODY:", res.body);
  }

  check(res, {
    "Status is 200": (res) => res.status === 200,
  });
}