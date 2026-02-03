import React, { useState } from "react";
import { PeriodHeader } from "./PeriodHeader";
import { PeriodCircle } from "./PeriodCircle";
import { PeriodControls } from "./PeriodControls";
import { EventsSlider } from "./EventSlider";
import { mockPeriods } from "../../data/mockPeriods";

export const TimePeriodsBlock: React.FC = () => {
  const periods = mockPeriods;
  const items = mockPeriods.map((item) => ({
    title: item.title,
  }));

  const [activePeriodIndex, setActivePeriodIndex] = useState(0);

  const activePeriod = periods[activePeriodIndex];

  const handleSelectPeriod = (index: number) => {
    setActivePeriodIndex(index);
  };

  const handlePrev = () => {
    setActivePeriodIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setActivePeriodIndex((prev) => Math.min(prev + 1, periods.length - 1));
  };

  return (
    <section className="historical">
      <div className="historical__container">
        <PeriodHeader
          startYear={activePeriod.startYear}
          endYear={activePeriod.endYear}
        />

        <PeriodCircle
          items={items}
          activeIndex={activePeriodIndex}
          onSelect={handleSelectPeriod}
        />

        <PeriodControls
          current={activePeriodIndex + 1}
          total={periods.length}
          onPrev={handlePrev}
          onNext={handleNext}
        />

        <EventsSlider events={activePeriod.events} />
      </div>
    </section>
  );
};
