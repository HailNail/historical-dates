import React, { useEffect, useRef, useState } from "react";
import { Event } from "../../types/types";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import gsap from "gsap";
interface EventsSliderProps {
  events: Event[];
}

export const EventsSlider = ({ events }: EventsSliderProps) => {
  const [prevEl, setPrevEl] = useState<HTMLButtonElement | null>(null);
  const [nextEl, setNextEl] = useState<HTMLButtonElement | null>(null);
  const [displayedEvents, setDisplayedEvents] = useState<Event[]>(events);
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const ROTATION_DURATION = 1;

  useEffect(() => {
    if (!containerRef.current) return;

    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    const tl = gsap.timeline();

    tl.to(containerRef.current, {
      opacity: 0,
      duration: 0.25,
      ease: "power1.in",
    })
      .add(() => {
        setDisplayedEvents(events);
      })
      .to(containerRef.current, {
        opacity: 1,
        duration: 0.6,
        delay: ROTATION_DURATION - 0.5,
        ease: "power2.out",
      });

    return () => {
      tl.kill();
    };
  }, [events]);

  return (
    <div className="historical__cards" ref={containerRef}>
      <div className="historical__cards-viewport">
        <Swiper
          key={displayedEvents[0]?.year || "empty"}
          modules={[Navigation]}
          breakpoints={{
            320: {
              spaceBetween: 25,
              slidesPerView: 1.5,
            },
            768: {
              spaceBetween: 80,
              slidesPerView: 3.5,
            },
          }}
          slidesOffsetBefore={0}
          slidesPerView={3.5}
          navigation={{
            prevEl,
            nextEl,
          }}
        >
          {displayedEvents.map((event) => (
            <SwiperSlide key={event.year} className="historical__card">
              <h3 className="card_title">{event.year}</h3>
              <p className="card_text">{event.text}</p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <button ref={(node) => setNextEl(node)} className="historical__next-card">
        <svg
          width="9"
          height="14"
          viewBox="0 0 9 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0.707092 0.707108L6.95709 6.95711L0.707093 13.2071"
            stroke="#42567A"
            stroke-width="2"
          />
        </svg>
      </button>

      <button ref={(node) => setPrevEl(node)} className="historical__prev-card">
        <svg
          width="9"
          height="14"
          viewBox="0 0 9 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.66418 0.707108L1.41419 6.95711L7.66418 13.2071"
            stroke="#42567A"
            stroke-width="2"
          />
        </svg>
      </button>
    </div>
  );
};
