import React from "react";

interface Props {
  startYear: number;
  endYear: number;
}

export const PeriodHeader: React.FC<Props> = ({ startYear, endYear }) => {
  return (
    <div className="historical__header">
      <div className="historical__title-block">
        <h1 className="historical__title">
          Исторические
          <br />
          даты
        </h1>
      </div>

      <div className="historical__years">
        <span className="historical__year historical__year--left">
          {startYear}
        </span>
        <span className="historical__year historical__year--right">
          {endYear}
        </span>
      </div>
    </div>
  );
};
