import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchLeaderboard } from "../services/leaderboard";

const Leaderboard: React.FC = () => {
  const { data, isLoading } = useQuery({ queryKey: ["leaderboard", "all"], queryFn: () => fetchLeaderboard("all") });

  return (
    <div className="card" style={{ minHeight: 200 }}>
      <h3>Leaderboard</h3>
      {isLoading && <p>Loading...</p>}
      {!isLoading && (
        <ol>
          {data?.map((entry: any, idx: number) => (
            <li key={idx}>
              {entry.userId?.username || "Anon"} — {entry.completionTime}s
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default Leaderboard;
