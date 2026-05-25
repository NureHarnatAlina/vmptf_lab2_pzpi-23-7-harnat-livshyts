const Joi = require("joi");

const createOrderSchema = Joi.object({
  customer: Joi.object({
    name: Joi.string().trim().min(2).max(120).required(),
    email: Joi.string().email().required(),
    phone: Joi.string().trim().min(7).max(20).required(),
    address: Joi.string().trim().min(5).max(200).required(),
  }).required(),
});

module.exports = { createOrderSchema };
