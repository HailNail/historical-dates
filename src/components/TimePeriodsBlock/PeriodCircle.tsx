import React from "react";

interface Props {
  count: number;
}

export const PeriodCircle: React.FC<Props> = ({ count }) => {
  return (
    <div className="historical__circle-wrapper">
      <div className="historical__circle" />

      <div className="historical__dots">
        {Array.from({ length: count }).map((_, index) => (
          <button
            key={index}
            className="historical__dot"
            aria-label={`Period ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
