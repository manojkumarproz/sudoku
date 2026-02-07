import { Puzzle } from "../models/Puzzle";
import createError from "http-errors";

export async function getPuzzleByLevel(level: number) {
  const puzzle = await Puzzle.findOne({ level, active: true });
  if (!puzzle) throw createError(404, "Puzzle not found");
  return puzzle;
}

export async function getDailyPuzzle() {
  const dayOfYear = Math.floor((Date.now() - Date.UTC(new Date().getUTCFullYear(), 0, 0)) / 86400000);
  const puzzle = await Puzzle.findOne({ level: dayOfYear });
  if (!puzzle) return Puzzle.findOne({ active: true }).sort({ level: 1 });
  return puzzle;
}
