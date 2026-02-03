import { useRef, useEffect, useState } from "react";
import classNames from "classnames";
import { gsap } from "gsap";

interface PeriodCircleProps {
  activeIndex: number;
  onSelect: (index: number) => void;
  items: { title: string }[];
}

export const PeriodCircle = ({
  activeIndex,
  onSelect,
  items,
}: PeriodCircleProps) => {
  const circleRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const currentRotationRef = useRef(0);
  const prevActiveIndex = useRef(activeIndex);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const radius = 268;
  const focusAngle = 30;
  const direction = 1;
  const baseOffset = -30;

  const count = items.length;
  const isMobile = windowWidth <= 376;
  const angleStep = 360 / count;

  const getRotationForIndex = (index: number) => {
    return focusAngle - (index * angleStep + baseOffset) * direction;
  };

  const resetCircle = () => {
    if (!circleRef.current) return;

    const initialRotation = getRotationForIndex(activeIndex);
    currentRotationRef.current = initialRotation;
    prevActiveIndex.current = activeIndex;

    gsap.set(circleRef.current, { rotation: initialRotation });

    dotsRef.current.forEach((dot, index) => {
      if (!dot) return;
      const number = dot.querySelector(".historical__dot-number");
      const titleEl = dot.querySelector(".historical__dot-title");

      gsap.killTweensOf([dot, number, titleEl]);

      gsap.set(dot, {
        rotation: -initialRotation,
        xPercent: -50,
        yPercent: -50,
      });

      if (index === activeIndex) {
        gsap.set(number, { scale: 1, opacity: 1 });
        gsap.set(titleEl, { opacity: 1, visibility: "visible" });
      } else {
        gsap.set(number, { scale: 0, opacity: 0 });
        gsap.set(titleEl, { opacity: 0, visibility: "hidden" });
      }
    });
  };

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isMobile) resetCircle();
  }, [count, isMobile]);

  useEffect(() => {
    if (!circleRef.current || isMobile) return;

    let indexDiff = activeIndex - prevActiveIndex.current;

    if (indexDiff > count / 2) {
      indexDiff -= count;
    } else if (indexDiff < -count / 2) {
      indexDiff += count;
    }

    const rotationChange = -(indexDiff * angleStep * direction);

    currentRotationRef.current += rotationChange;
    prevActiveIndex.current = activeIndex;

    gsap.to(circleRef.current, {
      rotation: currentRotationRef.current,
      duration: 1,
      ease: "power2.inOut",
    });

    dotsRef.current.forEach((dot, index) => {
      if (!dot) return;
      const number = dot.querySelector(".historical__dot-number");
      const titleEl = dot.querySelector(".historical__dot-title");

      gsap.killTweensOf([number, titleEl]);

      gsap.to(dot, {
        rotation: -currentRotationRef.current,
        xPercent: -50,
        yPercent: -50,
        duration: 1,
        ease: "power2.inOut",
      });

      if (index === activeIndex) {
        gsap.to(number, { scale: 1, opacity: 1, duration: 0.4, delay: 0.6 });
        gsap.to(titleEl, {
          opacity: 1,
          visibility: "visible",
          duration: 0.5,
          delay: 1.1,
        });
      } else {
        gsap.to(number, { scale: 0, opacity: 0, duration: 0.3 });
        gsap.to(titleEl, {
          opacity: 0,
          duration: 0.2,
          onComplete: () => {
            gsap.set(titleEl, { visibility: "hidden" });
          },
        });
      }
    });
  }, [activeIndex, windowWidth, count]);

  return (
    <div ref={circleRef} className="historical__circle">
      <div className="historical__orbit-dots">
        {items.map((item, i) => {
          const angle = i * angleStep * direction + baseOffset;
          const transformStyle = isMobile
            ? undefined
            : `rotate(${angle}deg) translateY(-${radius}px)`;

          return (
            <button
              key={i}
              ref={(el) => {
                dotsRef.current[i] = el;
              }}
              className={classNames(
                "historical__orbit-dot",
                i === activeIndex && "is-active",
              )}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: transformStyle,
                transformOrigin: "center",
              }}
              onClick={() => onSelect(i)}
              onMouseEnter={() => {
                if (i === activeIndex) return;

                const number = dotsRef.current[i]?.querySelector(
                  ".historical__dot-number",
                );

                if (number)
                  gsap.to(number, { scale: 1, opacity: 1, duration: 0.3 });
              }}
              onMouseLeave={() => {
                if (i === activeIndex) return;
                const number = dotsRef.current[i]?.querySelector(
                  ".historical__dot-number",
                );
                if (number)
                  gsap.to(number, { scale: 0, opacity: 0, duration: 0.3 });
              }}
              aria-label={`Select period ${i + 1}`}
            >
              <div className="historical__dot-content">
                <span className="historical__dot-number">{i + 1}</span>
                <span className="historical__dot-title">{item.title}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
