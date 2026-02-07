import mongoose, { Schema, Document } from "mongoose";

export interface IPuzzle extends Document {
  level: number;
  difficulty: "easy" | "medium" | "hard" | "expert";
  puzzleData: number[][];
  solution: number[][];
  createdAt: Date;
  active: boolean;
}

const puzzleSchema = new Schema<IPuzzle>(
  {
    level: { type: Number, required: true, unique: true, index: true },
    difficulty: { type: String, enum: ["easy", "medium", "hard", "expert"], required: true },
    puzzleData: { type: [[Number]], required: true },
    solution: { type: [[Number]], required: true },
    createdAt: { type: Date, default: Date.now },
    active: { type: Boolean, default: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const Puzzle = mongoose.model<IPuzzle>("Puzzle", puzzleSchema);
