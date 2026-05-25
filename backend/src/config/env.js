const env = {
  port: Number(process.env.PORT),
  mongoUri: process.env.MONGO_URI,
  clientUrl: process.env.CLIENT_URL,
};

module.exports = { env };
