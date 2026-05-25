const Cart = require("../../cart/schemas/Cart");
const Order = require("../schemas/Order");
const { ApiError } = require("../../../utils/apiError");

const createOrderFromCart = async (customer) => {
  const cart = await Cart.findOne().populate("items.product");

  if (!cart || cart.items.length === 0) {
    throw new ApiError(400, "Cart is empty");
  }

  const items = cart.items.map((item) => {
    const product = item.product;
    if (!product) {
      throw new ApiError(400, "Product not found in cart");
    }

    return {
      product: product._id,
      title: product.title,
      price: item.unitPrice,
      quantity: item.quantity,
      image: product.image || "",
      category: product.category || ""
    };
  });

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = await Order.create({
    customer,
    items,
    totalPrice,
    status: "pending"
  });

  cart.items = [];
  await cart.save();

  return order;
};

module.exports = { createOrderFromCart };
