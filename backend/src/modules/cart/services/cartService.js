const Cart = require("../schemas/Cart");
const Product = require("../../product/schemas/Product");
const { ApiError } = require("../../../utils/apiError");

const getOrCreateCart = async () => {
  let cart = await Cart.findOne();
  if (!cart) {
    cart = await Cart.create({ items: [] });
  }
  return cart;
};

const calculateTotal = (cart) =>
  cart.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);

const buildCartResponse = (cart) => {
  const items = cart.items.map((item) => ({
    productId: item.product?._id || item.product,
    title: item.product?.title || "",
    image: item.product?.image || "",
    category: item.product?.category || "",
    unitPrice: item.unitPrice,
    quantity: item.quantity,
    subtotal: item.unitPrice * item.quantity,
  }));
  const totalPrice = items.reduce((sum, item) => sum + item.subtotal, 0);

  return {
    id: cart._id,
    items,
    totalPrice,
    updatedAt: cart.updatedAt,
  };
};

const getCart = async () => {
  const cart = await getOrCreateCart();
  await cart.populate("items.product");
  return cart;
};

const addToCart = async (productId, quantity) => {
  const product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  const cart = await getOrCreateCart();
  const existing = cart.items.find(
    (item) => item.product.toString() === productId,
  );

  if (existing) {
    existing.quantity += quantity;
    existing.unitPrice = product.price;
  } else {
    cart.items.push({
      product: product._id,
      quantity,
      unitPrice: product.price,
    });
  }

  await cart.save();
  await cart.populate("items.product");
  return cart;
};

const updateQuantity = async (productId, quantity) => {
  const product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  const cart = await getOrCreateCart();
  const item = cart.items.find(
    (entry) => entry.product.toString() === productId,
  );

  if (!item) {
    throw new ApiError(404, "Cart item not found");
  }

  item.quantity = quantity;
  item.unitPrice = product.price;

  await cart.save();
  await cart.populate("items.product");
  return cart;
};

const removeFromCart = async (productId) => {
  const cart = await getOrCreateCart();
  const initialCount = cart.items.length;

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== productId,
  );

  if (cart.items.length === initialCount) {
    throw new ApiError(404, "Cart item not found");
  }

  await cart.save();
  await cart.populate("items.product");
  return cart;
};

module.exports = {
  getCart,
  addToCart,
  updateQuantity,
  removeFromCart,
  buildCartResponse,
};
