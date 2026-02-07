import mongoose, { Schema, Document, Types } from "mongoose";

export interface IProgress extends Document {
  userId?: Types.ObjectId;
  puzzleId: Types.ObjectId;
  state: number[][];
  timeSpent: number;
  mistakes: number;
  status: "in_progress" | "completed";
  updatedAt: Date;
  deviceId?: string;
}

const progressSchema = new Schema<IProgress>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", index: true },
    puzzleId: { type: Schema.Types.ObjectId, ref: "Puzzle", required: true, index: true },
    state: { type: [[Number]], required: true },
    timeSpent: { type: Number, default: 0 },
    mistakes: { type: Number, default: 0 },
    status: { type: String, enum: ["in_progress", "completed"], default: "in_progress" },
    deviceId: { type: String },
  },
  { timestamps: { createdAt: false, updatedAt: "updatedAt" } }
);

progressSchema.index({ userId: 1, puzzleId: 1 }, { unique: true, partialFilterExpression: { userId: { $exists: true } } });

export const Progress = mongoose.model<IProgress>("Progress", progressSchema);
