const express = require("express");
const { validate } = require("../../../middleware/validate");
const { createProductSchema } = require("../dto/createProductDto");
const { updateProductSchema } = require("../dto/updateProductDto");
const productController = require("../controllers/productController");

const router = express.Router();

router.get("/", productController.getProducts);
router.get("/:id", productController.getProduct);
router.post(
  "/",
  validate(createProductSchema),
  productController.createProduct,
);
router.patch(
  "/:id",
  validate(updateProductSchema),
  productController.updateProduct,
);
router.delete("/:id", productController.deleteProduct);

module.exports = router;
