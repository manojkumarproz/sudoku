import mongoose, { Schema, Document, Types } from "mongoose";

export interface ILeaderboard extends Document {
  userId: Types.ObjectId;
  puzzleId: Types.ObjectId;
  completionTime: number;
  period: "daily" | "weekly" | "all";
  createdAt: Date;
}

const leaderboardSchema = new Schema<ILeaderboard>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    puzzleId: { type: Schema.Types.ObjectId, ref: "Puzzle", required: true },
    completionTime: { type: Number, required: true },
    period: { type: String, enum: ["daily", "weekly", "all"], default: "all", index: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

leaderboardSchema.index({ puzzleId: 1, period: 1, completionTime: 1 });

export const Leaderboard = mongoose.model<ILeaderboard>("Leaderboard", leaderboardSchema);
