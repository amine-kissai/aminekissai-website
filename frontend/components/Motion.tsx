"use client";

import { useEffect, useState } from "react";

/** The two pictures that slowly take turns behind the top of the homepage. */
export function HeroBackdrop({ pause, play }: { pause: string; play: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <>
      <div className={paused ? "backdrop paused" : "backdrop"} aria-hidden="true">
        <div />
        <div />
      </div>
      <button
        type="button"
        className="pause"
        aria-label={paused ? play : pause}
        onClick={() => setPaused(!paused)}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d={paused ? "M8 5l11 7-11 7Z" : "M7 5h3.5v14H7ZM13.5 5H17v14h-3.5Z"} />
        </svg>
      </button>
    </>
  );
}

/** Marks the page while the visitor scrolls down. On phones, the chat button then steps aside. */
export function ScrollWatch() {
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      if (Math.abs(scrollY - last) < 8) return;
      document.documentElement.classList.toggle("reading", scrollY > last && scrollY > 200);
      last = scrollY;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return null;
}
