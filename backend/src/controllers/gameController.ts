import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import * as sudokuService from "../services/sudokuService";
import * as progressService from "../services/progressService";

export async function getPuzzle(req: Request, res: Response, next: NextFunction) {
  try {
    const level = Number(req.params.level);
    const puzzle = await sudokuService.getPuzzleByLevel(level);
    res.json(puzzle);
  } catch (err) {
    next(err);
  }
}

export async function getDaily(req: Request, res: Response, next: NextFunction) {
  try {
    const puzzle = await sudokuService.getDailyPuzzle();
    res.json(puzzle);
  } catch (err) {
    next(err);
  }
}

const saveSchema = z.object({
  puzzleId: z.string(),
  state: z.array(z.array(z.number())),
  timeSpent: z.number().nonnegative(),
  mistakes: z.number().nonnegative(),
  status: z.enum(["in_progress", "completed"]).optional(),
  deviceId: z.string().optional(),
});

export async function saveProgress(req: Request, res: Response, next: NextFunction) {
  try {
    const body = saveSchema.parse(req.body);
    const userId = req.user?.sub;
    const prog = await progressService.saveProgress({ ...body, userId });
    res.json(prog);
  } catch (err) {
    next(err);
  }
}

const completeSchema = z.object({
  puzzleId: z.string(),
  submitted: z.array(z.array(z.number())),
  timeSpent: z.number().nonnegative(),
});

export async function complete(req: Request, res: Response, next: NextFunction) {
  try {
    const body = completeSchema.parse(req.body);
    const userId = req.user?.sub;
    await progressService.completePuzzle({ ...body, userId });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

export async function getProgress(req: Request, res: Response, next: NextFunction) {
  try {
    const puzzleId = String(req.params.puzzleId);
    const userId = req.user?.sub;
    const prog = await progressService.getProgress({ userId, puzzleId });
    res.json(prog);
  } catch (err) {
    next(err);
  }
}
