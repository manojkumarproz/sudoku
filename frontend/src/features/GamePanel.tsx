import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import SudokuGrid from "../components/SudokuGrid";
import NumberPad from "../components/NumberPad";
import Timer from "../components/Timer";
import { fetchDaily } from "../services/game";
import { queueOrSend } from "../services/syncQueue";
import { useGameStore } from "../store/gameStore";

const GamePanel: React.FC = () => {
  const { data: puzzle, isLoading } = useQuery({ queryKey: ["daily"], queryFn: fetchDaily });
  const grid = useGameStore((s) => s.grid);
  const setGrid = useGameStore((s) => s.setGrid);
  const setMeta = useGameStore((s) => s.setMeta);
  const timeSpent = useGameStore((s) => s.timeSpent);
  const [selected, setSelected] = useState<[number, number] | null>(null);
  const [statusMsg, setStatusMsg] = useState("");

  useEffect(() => {
    if (puzzle) {
      setGrid(puzzle.puzzleData);
      setMeta({ puzzleId: puzzle._id, level: puzzle.level, timeSpent: 0, mistakes: 0 });
    }
  }, [puzzle, setGrid, setMeta]);

  const setNumber = (n: number) => {
    if (!selected) return;
    const [r, c] = selected;
    const next = grid.map((row, rIdx) => row.map((val, cIdx) => (rIdx === r && cIdx === c ? n : val)));
    setGrid(next);
    if (puzzle) {
      queueOrSend({
        type: "progress",
        payload: { puzzleId: puzzle._id, state: next, timeSpent, mistakes: 0 },
        clientTs: Date.now(),
      });
    }
  };

  const submit = async () => {
    if (!puzzle) return;
    try {
      await queueOrSend({
        type: "complete",
        payload: { puzzleId: puzzle._id, submitted: grid, timeSpent },
        clientTs: Date.now(),
      });
      setStatusMsg("Submitted!" + (navigator.onLine ? "" : " (queued offline)"));
    } catch (err: any) {
      setStatusMsg(err?.response?.data?.error || "Submit failed");
    }
  };

  return (
    <div className="card" style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ margin: 0 }}>Daily Sudoku</h2>
          {puzzle && <small>Level {puzzle.level} • {puzzle.difficulty}</small>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ color: navigator.onLine ? "green" : "#e11d48" }}>{navigator.onLine ? "Online" : "Offline"}</span>
          <Timer running={!isLoading && Boolean(puzzle)} />
        </div>
      </div>

      {isLoading && <p>Loading puzzle…</p>}
      {!isLoading && puzzle && (
        <>
          <SudokuGrid grid={grid} onCellSelect={(r, c) => setSelected([r, c])} />
          <NumberPad onSelect={setNumber} />
          <div style={{ display: "flex", gap: 8 }}>
            <button style={{ flex: 1, background: "#10b981", color: "#fff", padding: 12, borderRadius: 10 }} onClick={submit}>
              Validate & Complete
            </button>
          </div>
          {statusMsg && <small>{statusMsg}</small>}
        </>
      )}
    </div>
  );
};

export default GamePanel;
