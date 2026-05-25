import { client, apiRequest } from "./client";

export const getCart = () => apiRequest(client.get("/cart"));

export const addToCart = (productId, quantity = 1) =>
  apiRequest(client.post("/cart/items", { productId, quantity }));

export const updateCartItem = (productId, quantity) =>
  apiRequest(client.patch(`/cart/items/${productId}`, { quantity }));

export const removeCartItem = (productId) =>
  apiRequest(client.delete(`/cart/items/${productId}`));
