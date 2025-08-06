const { createDirectus, staticToken, rest } = require("@directus/sdk");

// Initialize Directus
const directus = createDirectus(process.env.DIRECTUS_URL)
  .with(staticToken(process.env.DIRECTUS_STATIC_TOKEN))
  .with(rest());

module.exports = directus;
