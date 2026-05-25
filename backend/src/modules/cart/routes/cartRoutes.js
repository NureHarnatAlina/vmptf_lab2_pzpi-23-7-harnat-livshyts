const express = require("express");
const { validate } = require("../../../middleware/validate");
const { addItemSchema } = require("../dto/addItemDto");
const { updateItemSchema } = require("../dto/updateItemDto");
const cartController = require("../controllers/cartController");

const router = express.Router();

router.get("/", cartController.getCartItems);
router.post("/items", validate(addItemSchema), cartController.addItem);
router.patch(
  "/items/:productId",
  validate(updateItemSchema),
  cartController.updateItem,
);
router.delete("/items/:productId", cartController.removeItem);

module.exports = router;
