const Joi = require("joi");

const createProductSchema = Joi.object({
  title: Joi.string().trim().min(2).max(120).required(),
  description: Joi.string().trim().min(10).max(2000).required(),
  price: Joi.number().min(0).required(),
  image: Joi.string().uri().allow(""),
  category: Joi.string().trim().min(2).max(80).required(),
  stockQuantity: Joi.number().integer().min(0).required(),
});

module.exports = { createProductSchema };
