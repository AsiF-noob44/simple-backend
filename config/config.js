const mongoose = require("mongoose");

const config = {
  PORT: process.env.PORT || 3000,
  MONGODB_URI: process.env.MONGODB_URI || "mongodb://localhost:27017/blogdb",
  JWT_SECRET: process.env.JWT_SECRET || "your-secret-key",
  NODE_ENV: process.env.NODE_ENV || "development",
};

// No Actual Database Connection in this Simple Project, Just for Proper Structure.
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = { config, connectDB };
