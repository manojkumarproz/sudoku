import { create } from "zustand";

export interface PuzzleState {
  puzzleId?: string;
  level?: number;
  grid: number[][];
  mistakes: number;
  timeSpent: number;
}

interface GameState extends PuzzleState {
  setGrid: (grid: number[][]) => void;
  setMeta: (data: Partial<PuzzleState>) => void;
  incrementTime: (delta: number) => void;
}

const emptyGrid = Array.from({ length: 9 }, () => Array(9).fill(0));

export const useGameStore = create<GameState>((set) => ({
  puzzleId: undefined,
  level: undefined,
  grid: emptyGrid,
  mistakes: 0,
  timeSpent: 0,
  setGrid: (grid) => set({ grid }),
  setMeta: (data) => set(data),
  incrementTime: (delta) => set((state) => ({ timeSpent: state.timeSpent + delta })),
}));
