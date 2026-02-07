import api from "./apiClient";

export interface PuzzleDto {
  _id: string;
  level: number;
  difficulty: "easy" | "medium" | "hard" | "expert";
  puzzleData: number[][];
  solution: number[][];
}

export async function fetchPuzzle(level: number) {
  const { data } = await api.get<PuzzleDto>(`/puzzle/${level}`);
  return data;
}

export async function fetchDaily() {
  const { data } = await api.get<PuzzleDto>("/daily");
  return data;
}

export async function saveProgress(payload: {
  puzzleId: string;
  state: number[][];
  timeSpent: number;
  mistakes: number;
  status?: "in_progress" | "completed";
  deviceId?: string;
}) {
  const { data } = await api.post("/progress", payload);
  return data;
}

export async function completePuzzle(payload: { puzzleId: string; submitted: number[][]; timeSpent: number }) {
  const { data } = await api.post("/complete", payload);
  return data;
}

export async function fetchProgress(puzzleId: string) {
  const { data } = await api.get(`/progress/${puzzleId}`);
  return data;
}
