const { sendSuccess } = require("../../../utils/apiResponse");
const { asyncHandler } = require("../../../utils/asyncHandler");
const cartService = require("../services/cartService");

const getCartItems = asyncHandler(async (req, res) => {
  const cart = await cartService.getCart();
  const payload = cartService.buildCartResponse(cart);
  sendSuccess(res, 200, payload, "Cart loaded");
});

const addItem = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;
  const cart = await cartService.addToCart(productId, quantity);
  const payload = cartService.buildCartResponse(cart);
  sendSuccess(res, 200, payload, "Item added to cart");
});

const updateItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  const cart = await cartService.updateQuantity(req.params.productId, quantity);
  const payload = cartService.buildCartResponse(cart);
  sendSuccess(res, 200, payload, "Cart updated");
});

const removeItem = asyncHandler(async (req, res) => {
  const cart = await cartService.removeFromCart(req.params.productId);
  const payload = cartService.buildCartResponse(cart);
  sendSuccess(res, 200, payload, "Item removed from cart");
});

module.exports = {
  getCartItems,
  addItem,
  updateItem,
  removeItem
};
