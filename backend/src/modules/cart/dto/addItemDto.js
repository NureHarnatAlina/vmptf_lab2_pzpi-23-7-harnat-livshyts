const Joi = require("joi");

const addItemSchema = Joi.object({
  productId: Joi.string().required(),
  quantity: Joi.number().integer().min(1).default(1),
});

module.exports = { addItemSchema };
