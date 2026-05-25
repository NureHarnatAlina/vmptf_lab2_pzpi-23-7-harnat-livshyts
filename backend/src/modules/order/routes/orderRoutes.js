const express = require("express");
const { validate } = require("../../../middleware/validate");
const { createOrderSchema } = require("../dto/createOrderDto");
const orderController = require("../controllers/orderController");

const router = express.Router();

router.post("/", validate(createOrderSchema), orderController.createOrder);

module.exports = router;
