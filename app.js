//? Basic Setup
require("dotenv").config();
const express = require("express");
const app = express();
const route = require("./src/routes/api");
const { config, connectDB } = require("./config/config");

//? Connect to Database
connectDB();

//? Setup Middlewares
const rateLimiter = require("express-rate-limit");
const helmet = require("helmet");
const cors = require("cors");
const hpp = require("hpp");

//? Common Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//? Security Middlewares Implementation
app.use(helmet());
app.use(cors());
app.use(hpp());

//? Rate Limiter Configuration
const limiter = rateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 100, // limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again later.",
});
app.use(limiter);

//? Default API Route
app.use("/api/blogs", route);

module.exports = { app, PORT: config.PORT };
