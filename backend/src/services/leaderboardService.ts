import { Leaderboard } from "../models/Leaderboard";

export async function getLeaderboard(params: { puzzleId?: string; period?: "daily" | "weekly" | "all"; limit?: number }) {
  const { puzzleId, period = "all", limit = 50 } = params;
  const query: any = { period };
  if (puzzleId) query.puzzleId = puzzleId;
  return Leaderboard.find(query)
    .sort({ completionTime: 1 })
    .limit(limit)
    .populate("userId", "username");
}
