import mongoose from "mongoose";
import env from "./env";

export async function connectDb() {
  mongoose.set("strictQuery", true);

  // Prefer real DB; optionally fall back to in-memory for local dev
  const shouldTryMemory = env.useMemoryDb || env.nodeEnv !== "production";

  try {
    await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    return mongoose.connection;
  } catch (err) {
    if (!shouldTryMemory) throw err;
    const { MongoMemoryServer } = await import("mongodb-memory-server");
    const mem = await MongoMemoryServer.create();
    const uri = mem.getUri("sudoku");
    await mongoose.connect(uri);
    return mongoose.connection;
  }
}
