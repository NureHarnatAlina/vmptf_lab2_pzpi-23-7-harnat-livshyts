const { sendSuccess } = require("../../../utils/apiResponse");
const { asyncHandler } = require("../../../utils/asyncHandler");
const orderService = require("../services/orderService");

const createOrder = asyncHandler(async (req, res) => {
  const order = await orderService.createOrderFromCart(req.body.customer);
  sendSuccess(res, 201, order, "Order created");
});

module.exports = { createOrder };
