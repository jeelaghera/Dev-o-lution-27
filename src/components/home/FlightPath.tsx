
"use client";

import { useEffect, useRef } from "react";

export function FlightPath({
  children,
}: {
  children: React.ReactNode;
}) {
  const container = useRef<HTMLDivElement>(null);
  const rocket = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current;
    const rocketElement = rocket.current;

    if (!element || !rocketElement) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let frame = 0;

    const update = () => {
      const height = element.offsetHeight;
      const rect = element.getBoundingClientRect();

      const progress = reducedMotion
        ? 1
        : Math.min(
            1,
            Math.max(
              0,
              (window.innerHeight * 0.72 - rect.top) /
                (rect.height + window.innerHeight * 0.28)
            )
          );

      const position = 20 + progress * Math.max(0, height - 40);

      rocketElement.style.top = `${position}px`;
    };

    const scheduleUpdate = () => {
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();

    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });

    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={container} className="relative w-full">
      {/* Vertical space trail */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-[18px] top-0 w-[3px] -translate-x-1/2 bg-gradient-to-b from-[#fbbc05] via-[#4285f4] to-[#ea4335] opacity-70 md:left-1/2"
      />

      {/* Dotted trail overlay */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-[18px] top-0 -translate-x-1/2 border-l-2 border-dashed border-[#f6f3ea]/30 md:left-1/2"
      />

      {/* Travelling rocket */}
      <div
        ref={rocket}
        aria-label="Rocket travelling down the event timeline"
        className="pointer-events-none absolute left-[18px] z-20 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#0c0d12] bg-[#fbbc05] text-2xl shadow-[0_0_22px_rgba(251,188,5,0.55)] transition-[top] duration-100 ease-out md:left-1/2"
      >
       <span className="inline-block rotate-[135deg]">🚀</span>
      </div>

      {children}
    </div>
  );
}