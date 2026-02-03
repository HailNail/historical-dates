interface PeriodControlsProps {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}

export const PeriodControls = ({
  current,
  total,
  onNext,
  onPrev,
}: PeriodControlsProps) => {
  return (
    <div className="historical__controls">
      <div className="historical__counter">
        <div className="historical__counter">
          {String(current).padStart(2, "0")}/{String(total).padStart(2, "0")}
        </div>
      </div>

      <div className="historical__buttons">
        <button
          className="historical__nav-btn historical__nav-btn--prev"
          onClick={onPrev}
          disabled={current === 1}
        >
          <svg
            className="icon-desktop"
            width="9"
            height="14"
            viewBox="0 0 9 14"
            fill="none"
          >
            <path
              d="M7.66418 0.707108L1.41419 6.95711L7.66418 13.2071"
              stroke="#42567A"
              strokeWidth="2"
            />
          </svg>

          <svg
            className="icon-mobile"
            width="6"
            height="8"
            viewBox="0 0 6 8"
            fill="none"
          >
            <path
              d="M4.53918 0.707093L1.41418 3.83209L4.53918 6.95709"
              stroke="#42567A"
              strokeWidth="2"
            />
          </svg>
        </button>

        <button
          className="historical__nav-btn historical__nav-btn--next"
          onClick={onNext}
          disabled={current === total}
        >
          <svg
            className="icon-desktop"
            width="9"
            height="14"
            viewBox="0 0 9 14"
            fill="none"
          >
            <path
              d="M0.707092 0.707108L6.95709 6.95711L0.707093 13.2071"
              stroke="#42567A"
              strokeWidth="2"
            />
          </svg>

          <svg
            className="icon-mobile"
            width="6"
            height="8"
            viewBox="0 0 6 8"
            fill="none"
          >
            <path
              d="M1.46082 0.707093L4.58582 3.83209L1.46082 6.95709"
              stroke="#42567A"
              strokeWidth="2"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};
