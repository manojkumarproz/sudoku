import api from "./apiClient";

export async function fetchLeaderboard(period: "daily" | "weekly" | "all" = "all") {
  const { data } = await api.get("/leaderboard", { params: { period } });
  return data;
}
