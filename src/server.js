const path = require("path");
const dotenv = require("dotenv");
const rateLimit = require("express-rate-limit");

// Use __dirname directly in CommonJS
const envpath = path.join(__dirname, "../.env");
dotenv.config({ path: envpath });

const express = require("express");
const router = require("./routes/routes");
const helmet = require("helmet");
const morgan = require("morgan");

const server = express();

const apiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 60,
  message: {
    status: 429,
    message: "Too many requests from this IP, please try again after 1 minutes",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

server.use(helmet());

server.use(morgan("combined"));
server.use(express.json({ limit: "50mb" }));

server.use("/api", [apiLimiter]);

setupRoutes(server);

module.exports = server;
