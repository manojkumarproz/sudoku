import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import * as leaderboardService from "../services/leaderboardService";

const querySchema = z.object({
  puzzleId: z.string().optional(),
  period: z.enum(["daily", "weekly", "all"]).optional(),
});

export async function list(req: Request, res: Response, next: NextFunction) {
  try {
    const query = querySchema.parse(req.query);
    const data = await leaderboardService.getLeaderboard({
      puzzleId: query.puzzleId,
      period: (query.period as any) || "all",
    });
    res.json(data);
  } catch (err) {
    next(err);
  }
}
