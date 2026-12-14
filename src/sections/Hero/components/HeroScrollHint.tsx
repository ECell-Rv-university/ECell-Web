"use client";
import React, { useEffect, useRef } from "react";
import HeroSocials from "./HeroSocials";
import "@/src/sections/Hero/styles/HeroScrollHint.css";

interface HeroScrollHintProps {
  ref?: React.Ref<HTMLDivElement>;
  onExplore: () => void;
}

/** Bottom bar: who we are, handwritten "(Scroll for more)" cue, socials and local time. */
export default function HeroScrollHint({ ref, onExplore }: HeroScrollHintProps): React.ReactElement {
  const clockRef = useRef<HTMLSpanElement | null>(null);

  // Live Bengaluru time. Written straight to the DOM so the server render (no
  // time) and the client never disagree during hydration.
  useEffect(() => {
    const clock = clockRef.current;
    if (!clock) return;
    const format = new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata",
    });
    const update = () => {
      clock.textContent = format.format(new Date());
    };
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div ref={ref} className="hero__scroll-hint">
      <span className="hero__scroll-meta">
        Entrepreneurship Cell
        <br />
        RV University
      </span>

      <button
        type="button"
        className="hero__scroll-cue"
        onClick={onExplore}
        aria-label="Scroll for more"
      >
        <span className="hero__scroll-label" aria-hidden="true">
          (Scroll for more)
        </span>
        <svg
          className="hero__scroll-arrow"
          viewBox="0 0 24 44"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M11.6 2.5C11.9 13.5 12.2 26.5 12.1 38.5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M6.4 33.4C8.4 35.8 10.3 37.9 12.1 40.4C13.8 37.3 15.6 34.4 17.6 31.6"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className="hero__scroll-end">
        <HeroSocials />
        <span className="hero__scroll-meta hero__scroll-meta--right">
          Bengaluru, IN
          <br />
          <span ref={clockRef}>--:--</span> IST
        </span>
      </div>
    </div>
  );
}
