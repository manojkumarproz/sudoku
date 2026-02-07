import { Progress } from "../models/Progress";
import { Leaderboard } from "../models/Leaderboard";
import { Puzzle } from "../models/Puzzle";
import createError from "http-errors";
import { validateSolution } from "../utils/puzzleValidator";
import { Types } from "mongoose";

export async function saveProgress(params: {
  userId?: string;
  puzzleId: string;
  state: number[][];
  timeSpent: number;
  mistakes: number;
  status?: "in_progress" | "completed";
  deviceId?: string;
}) {
  const { userId, puzzleId, state, timeSpent, mistakes, status = "in_progress", deviceId } = params;
  const query: any = { puzzleId: new Types.ObjectId(puzzleId) };
  if (userId) query.userId = new Types.ObjectId(userId);
  const update = { state, timeSpent, mistakes, status, deviceId, updatedAt: new Date() };
  const prog = await Progress.findOneAndUpdate(query, update, { upsert: true, new: true, setDefaultsOnInsert: true });
  return prog;
}

export async function completePuzzle(params: {
  userId?: string;
  puzzleId: string;
  submitted: number[][];
  timeSpent: number;
}) {
  const puzzle = await Puzzle.findById(params.puzzleId);
  if (!puzzle) throw createError(404, "Puzzle not found");
  if (!validateSolution(params.submitted, puzzle.solution)) {
    throw createError(400, "Invalid solution");
  }

  await saveProgress({
    userId: params.userId,
    puzzleId: params.puzzleId,
    state: params.submitted,
    timeSpent: params.timeSpent,
    mistakes: 0,
    status: "completed",
  });

  if (params.userId) {
    await Leaderboard.create({
      userId: new Types.ObjectId(params.userId),
      puzzleId: puzzle._id,
      completionTime: params.timeSpent,
      period: "all",
    });
  }
}

export async function getProgress(params: { userId?: string; puzzleId: string }) {
  const query: any = { puzzleId: new Types.ObjectId(params.puzzleId) };
  if (params.userId) query.userId = new Types.ObjectId(params.userId);
  return Progress.findOne(query);
}
