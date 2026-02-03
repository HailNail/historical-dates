import gsap from "gsap";
import { useEffect, useRef } from "react";

interface PeriodHeaderProps {
  startYear: number;
  endYear: number;
}

export const PeriodHeader = ({ startYear, endYear }: PeriodHeaderProps) => {
  const startRef = useRef<HTMLSpanElement>(null);
  const endRef = useRef<HTMLSpanElement>(null);

  const prevValues = useRef({ start: startYear, end: endYear });

  useEffect(() => {
    const startObj = { val: prevValues.current.start };
    const endObj = { val: prevValues.current.end };

    gsap.to(startObj, {
      val: startYear,
      duration: 1,
      ease: "power2.out",
      onUpdate: () => {
        if (startRef.current)
          startRef.current.textContent = Math.round(startObj.val).toString();
      },
    });

    gsap.to(endObj, {
      val: endYear,
      duration: 1,
      ease: "power2.out",
      onUpdate: () => {
        if (endRef.current)
          endRef.current.textContent = Math.round(endObj.val).toString();
      },
    });

    prevValues.current = { start: startYear, end: endYear };
  }, [startYear, endYear]);
  return (
    <div className="historical__header">
      <div className="historical__title-block">
        <svg
          width="5"
          height="120"
          viewBox="0 0 5 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2.5 0L2.49999 120"
            stroke="url(#paint0_linear_1_56)"
            stroke-width="5"
          />
          <defs>
            <linearGradient
              id="paint0_linear_1_56"
              x1="3"
              y1="-6"
              x2="2.99999"
              y2="102"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#3877EE" />
              <stop offset="1" stop-color="#EF5DA8" />
            </linearGradient>
          </defs>
        </svg>
        <h1 className="historical__title">
          Исторические
          <br />
          даты
        </h1>
      </div>

      <div className="historical__years">
        <span
          className="historical__year historical__year--left"
          ref={startRef}
        >
          {startYear}
        </span>
        <span className="historical__year historical__year--right" ref={endRef}>
          {endYear}
        </span>
        <svg
          width="280"
          height="1"
          viewBox="0 0 280 1"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 0.5H280" stroke="#C7CDD9" />
        </svg>
      </div>
    </div>
  );
};
