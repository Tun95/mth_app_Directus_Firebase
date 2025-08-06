module.exports = {
  port: process.env.PORT || 5000,
  db: {
    firebase: {},

    directus: {},
  },
  env: process.env.NODE_ENV || "development",
  logtail: {
    apiKey: process.env.LOGTAIL_API_KEY || "fsnppivvTxFrcWaPEhKLESNZ",
    endpoint:
      process.env.LOGTAIL_ENDPOINT ||
      "https://s1221069.eu-nbg-2.betterstackdata.com",
  },
  jwtSecret: process.env.JWT_SECRET || "mywebsecret",
  jwtExpiration: process.env.JWT_EXPIRATION || "1h",
};
