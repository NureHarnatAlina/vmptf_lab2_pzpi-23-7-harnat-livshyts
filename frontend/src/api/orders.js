import { client, apiRequest } from "./client";

export const createOrder = (customer) =>
  apiRequest(client.post("/orders", { customer }));
