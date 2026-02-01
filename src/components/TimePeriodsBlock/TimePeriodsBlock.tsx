import React from "react";
import "./TimePeriodsBlock.scss";
import { TimePeriod } from "./types";

const mockPeriods: TimePeriod[] = [
  {
    id: 1,
    title: "Наука",
    startYear: 2015,
    endYear: 2022,
    events: [
      {
        year: 2015,
        text: "13 сентября — частное солнечное затмение...",
      },
      {
        year: 2016,
        text: "Телескоп «Хаббл» обнаружил...",
      },
      {
        year: 2017,
        text: "Tesla представила электрический грузовик",
      },
    ],
  },
];

export const TimePeriodsBlock: React.FC = () => {
  const periods: TimePeriod[] = mockPeriods;

  const activePeriod = periods[0];

  return (
    <section className="historical">
      <div className="historical__container">
        {/* Title */}
        <div className="historical__title-block">
          <h1 className="historical__title">
            Исторические
            <br />
            даты
          </h1>
        </div>

        {/* Years */}
        <div className="historical__years">
          <span className="historical__year historical__year--left">
            {activePeriod.startYear}
          </span>
          <span className="historical__year historical__year--right">
            {activePeriod.endYear}
          </span>
        </div>

        {/* Circle (still static) */}
        <div className="historical__circle" />

        {/* Cards */}
        <div className="historical__cards">
          {activePeriod.events.map((event) => (
            <div key={event.year} className="historical__card">
              <h3 className="card_title">{event.year}</h3>
              <p className="card_text">{event.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
