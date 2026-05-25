const express = require("express");
const cors = require("cors");
const { env } = require("./config/env");
const { notFound } = require("./middleware/notFound");
const { errorHandler } = require("./middleware/errorHandler");
const productRoutes = require("./modules/product/routes/productRoutes");
const cartRoutes = require("./modules/cart/routes/cartRoutes");
const orderRoutes = require("./modules/order/routes/orderRoutes");

const app = express();

app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
