import React from "react";
import "./NumberPad.css";

interface Props {
  onSelect: (num: number) => void;
}

const NumberPad: React.FC<Props> = ({ onSelect }) => {
  return (
    <div className="pad">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
        <button key={n} onClick={() => onSelect(n)}>
          {n}
        </button>
      ))}
      <button className="clear" onClick={() => onSelect(0)}>Clear</button>
    </div>
  );
};

export default NumberPad;
