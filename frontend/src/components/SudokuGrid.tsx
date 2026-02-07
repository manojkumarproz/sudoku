import React from "react";
import "./SudokuGrid.css";

interface Props {
  grid: number[][];
  onCellSelect?: (row: number, col: number) => void;
}

const SudokuGrid: React.FC<Props> = ({ grid, onCellSelect }) => {
  return (
    <div className="grid">
      {grid.map((row, rIdx) => (
        <div key={rIdx} className="row">
          {row.map((value, cIdx) => {
            const borders = `${(rIdx + 1) % 3 === 0 ? " thick-bottom" : ""}${(cIdx + 1) % 3 === 0 ? " thick-right" : ""}${rIdx % 3 === 0 ? " thick-top" : ""}${cIdx % 3 === 0 ? " thick-left" : ""}`;
            return (
              <button
                key={cIdx}
                className={`cell${borders}`}
                onClick={() => onCellSelect?.(rIdx, cIdx)}
              >
                {value || ""}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default SudokuGrid;
