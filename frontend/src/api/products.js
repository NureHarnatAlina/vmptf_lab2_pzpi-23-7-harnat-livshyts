import { client, apiRequest } from "./client";

export const getProducts = () => apiRequest(client.get("/products"));

export const getProductById = (id) => apiRequest(client.get(`/products/${id}`));
