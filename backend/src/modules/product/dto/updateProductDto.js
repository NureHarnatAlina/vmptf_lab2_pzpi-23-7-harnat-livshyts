const Joi = require("joi");

const updateProductSchema = Joi.object({
  title: Joi.string().trim().min(2).max(120),
  description: Joi.string().trim().min(10).max(2000),
  price: Joi.number().min(0),
  image: Joi.string().uri().allow(""),
  category: Joi.string().trim().min(2).max(80),
  stockQuantity: Joi.number().integer().min(0),
}).min(1);

module.exports = { updateProductSchema };
