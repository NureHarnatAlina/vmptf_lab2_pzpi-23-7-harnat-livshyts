const { sendSuccess } = require("../../../utils/apiResponse");
const { asyncHandler } = require("../../../utils/asyncHandler");
const productService = require("../services/productService");

const getProducts = asyncHandler(async (req, res) => {
  const products = await productService.getAllProducts();
  sendSuccess(res, 200, products, "Products fetched");
});

const getProduct = asyncHandler(async (req, res) => {
  const product = await productService.getProductById(req.params.id);
  sendSuccess(res, 200, product, "Product fetched");
});

const createProduct = asyncHandler(async (req, res) => {
  const product = await productService.createProduct(req.body);
  sendSuccess(res, 201, product, "Product created");
});

const updateProduct = asyncHandler(async (req, res) => {
  const product = await productService.updateProduct(req.params.id, req.body);
  sendSuccess(res, 200, product, "Product updated");
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await productService.deleteProduct(req.params.id);
  sendSuccess(res, 200, product, "Product deleted");
});

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};
