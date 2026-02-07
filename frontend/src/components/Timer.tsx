import React, { useEffect } from "react";
import { useGameStore } from "../store/gameStore";

interface Props {
  running?: boolean;
}

const Timer: React.FC<Props> = ({ running = true }) => {
  const timeSpent = useGameStore((s) => s.timeSpent);
  const increment = useGameStore((s) => s.incrementTime);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => increment(1), 1000);
    return () => clearInterval(id);
  }, [running, increment]);

  const minutes = Math.floor(timeSpent / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (timeSpent % 60).toString().padStart(2, "0");

  return <span>{minutes}:{seconds}</span>;
};

export default Timer;
