import dotenv from "dotenv";

dotenv.config();

const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 4000,
  mongoUri: process.env.MONGO_URI || "mongodb://localhost:27017/sudoku",
  jwtSecret: process.env.JWT_SECRET || "change-me",
  corsOrigins: (process.env.CORS_ORIGINS || "http://localhost:5173").split(","),
  redisUrl: process.env.REDIS_URL || "",
  useMemoryDb: process.env.USE_IN_MEMORY_DB === "true",
};

export default env;
