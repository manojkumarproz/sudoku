import express from "express";
import http from "http";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import env from "./config/env";
import { connectDb } from "./config/db";
import authRoutes from "./routes/authRoutes";
import gameRoutes from "./routes/gameRoutes";
import leaderboardRoutes from "./routes/leaderboardRoutes";
import { errorHandler } from "./middleware/errorHandler";
import { initSocket } from "./ws/socketInit";
import { Puzzle } from "./models/Puzzle";

async function bootstrap() {
  await connectDb();

  // Auto-seed a starter puzzle if DB is empty (useful for first run / in-memory DB)
  const puzzleCount = await Puzzle.estimatedDocumentCount();
  if (puzzleCount === 0) {
    await Puzzle.create({
      level: 1,
      difficulty: "easy",
      puzzleData: [
        [5, 3, 0, 0, 7, 0, 0, 0, 0],
        [6, 0, 0, 1, 9, 5, 0, 0, 0],
        [0, 9, 8, 0, 0, 0, 0, 6, 0],
        [8, 0, 0, 0, 6, 0, 0, 0, 3],
        [4, 0, 0, 8, 0, 3, 0, 0, 1],
        [7, 0, 0, 0, 2, 0, 0, 0, 6],
        [0, 6, 0, 0, 0, 0, 2, 8, 0],
        [0, 0, 0, 4, 1, 9, 0, 0, 5],
        [0, 0, 0, 0, 8, 0, 0, 7, 9],
      ],
      solution: [
        [5, 3, 4, 6, 7, 8, 9, 1, 2],
        [6, 7, 2, 1, 9, 5, 3, 4, 8],
        [1, 9, 8, 3, 4, 2, 5, 6, 7],
        [8, 5, 9, 7, 6, 1, 4, 2, 3],
        [4, 2, 6, 8, 5, 3, 7, 9, 1],
        [7, 1, 3, 9, 2, 4, 8, 5, 6],
        [9, 6, 1, 5, 3, 7, 2, 8, 4],
        [2, 8, 7, 4, 1, 9, 6, 3, 5],
        [3, 4, 5, 2, 8, 6, 1, 7, 9],
      ],
    });
    console.log("Seeded starter puzzle");
  }

  const app = express();
  const server = http.createServer(app);
  initSocket(server);

  app.use(cors({ origin: env.corsOrigins, credentials: true }));
  app.use(helmet());
  app.use(compression());
  app.use(express.json({ limit: "1mb" }));
  app.use(morgan("dev"));

  app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
  app.use("/api/auth", authRoutes);
  app.use("/api", gameRoutes);
  app.use("/api/leaderboard", leaderboardRoutes);

  app.use(errorHandler);

  server.listen(env.port, () => {
    console.log(`API running on http://localhost:${env.port}`);
  });
}

bootstrap().catch((err) => {
  console.error("Failed to start server", err);
  process.exit(1);
});
