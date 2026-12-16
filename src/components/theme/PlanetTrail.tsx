"use client";

import { useEffect, useRef } from "react";
import { confetti } from "./confetti";

const GUTTER_SIZE = 96; // planet width once it has left the hero
const CONTENT_WIDTH = 1024; // matches max-w-5xl on the page

const EYES = [
  { x: 76, y: 82 },
  { x: 108, y: 72 },
];

/** Squash, spin and spray confetti. */
function poke(e: React.MouseEvent<HTMLButtonElement>) {
  const button = e.currentTarget;
  const box = button.getBoundingClientRect();
  confetti(box.left + box.width / 2, box.top + box.height / 2, 50);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  button.querySelector("svg")?.animate(
    [
      { transform: "scale(1) rotate(0deg)" },
      { transform: "scale(1.25, 0.75) rotate(0deg)", offset: 0.15 },
      { transform: "scale(0.9, 1.15) rotate(180deg)", offset: 0.55 },
      { transform: "scale(1) rotate(360deg)" },
    ],
    { duration: 800, easing: "ease-out" },
  );
}

/** The planet from the logo, with a face and a small moon. Body colour is `currentColor`, set to blue by its wrappers. */
function Planet() {
  return (
    <button
      type="button"
      onClick={poke}
      aria-label="Poke the planet"
      className="group pointer-events-auto relative block aspect-square w-full cursor-pointer rounded-full"
    >
      <svg viewBox="0 0 200 200" fill="none" className="size-full" aria-hidden>
        <g transform="rotate(-32 100 100)" strokeLinecap="round">
          <path d="M8 100a92 28 0 0 1 184 0" stroke="#f6f3ea" strokeWidth="9" />
          <circle cx="100" cy="100" r="60" fill="currentColor" />
          <circle cx="78" cy="74" r="11" fill="#000" opacity="0.18" />
          <circle cx="122" cy="92" r="7" fill="#000" opacity="0.18" />
          <circle cx="104" cy="58" r="5" fill="#000" opacity="0.18" />
          <path d="M8 100a92 28 0 0 0 184 0" stroke="#0c0d12" strokeWidth="19" />
          <path d="M8 100a92 28 0 0 0 184 0" stroke="#f6f3ea" strokeWidth="9" />
        </g>
        {EYES.map(({ x, y }) => (
          <g key={x} className="blink">
            <circle cx={x} cy={y} r="13" fill="#f6f3ea" stroke="#0c0d12" strokeWidth="3" />
            <circle data-pupil cx={x} cy={y} r="6" fill="#0c0d12" />
          </g>
        ))}
        <path
          d="M86 100q12 8 22-6"
          stroke="#0c0d12"
          strokeWidth="4"
          strokeLinecap="round"
          className="group-hover:hidden"
        />
        <ellipse cx="97" cy="101" rx="8" ry="9" fill="#0c0d12" className="hidden group-hover:block" />
      </svg>
      <span aria-hidden className="orbit pointer-events-none absolute inset-0">
        <span className="absolute left-1/2 top-0 size-[9%] rounded-full bg-[#f6f3ea]" />
      </span>
    </button>
  );
}

/**
 * Starts large in the hero. On wide screens it then flies into the right margin and
 * rides down as you scroll.
 */
export function PlanetTrail() {
  const dock = useRef<HTMLDivElement>(null);
  const flyer = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const home = dock.current;
    const ship = flyer.current;
    const progressBar = bar.current;
    if (!home || !ship || !progressBar) return;

    const wide = window.matchMedia(
      "(min-width: 1280px) and (prefers-reduced-motion: no-preference)",
    );
    let raf = 0;

    const update = () => {
      raf = 0;
      const { clientWidth, clientHeight, scrollHeight } = document.documentElement;
      const progress = Math.min(1, window.scrollY / Math.max(1, scrollHeight - clientHeight));
      progressBar.style.transform = `scaleX(${progress})`;

      home.style.visibility = wide.matches ? "hidden" : "visible";
      ship.style.display = wide.matches ? "block" : "none";
      if (!wide.matches) return;

      const from = home.getBoundingClientRect();
      const t = Math.min(1, window.scrollY / (clientHeight * 0.6));
      const ease = t * t * (3 - 2 * t);
      const mix = (a: number, b: number) => a + (b - a) * ease;

      const toX = clientWidth - (clientWidth - CONTENT_WIDTH) / 4;
      const toY = 150 + progress * (clientHeight - 240);
      const size = mix(from.width, GUTTER_SIZE);
      const x = mix(from.left + from.width / 2, toX + Math.sin(progress * Math.PI * 6) * 14);
      const y = mix(from.top + from.height / 2, toY);

      ship.style.width = `${size}px`;
      ship.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2}px, 0) rotate(${progress * 40}deg)`;
    };

    // eyes follow the pointer
    const look = (e: PointerEvent) => {
      for (const planet of [home, ship]) {
        const box = planet.getBoundingClientRect();
        const angle = Math.atan2(
          e.clientY - box.top - box.height / 2,
          e.clientX - box.left - box.width / 2,
        );
        planet.querySelectorAll<SVGElement>("[data-pupil]").forEach((pupil) => {
          pupil.style.transform = `translate(${Math.cos(angle) * 5}px, ${Math.sin(angle) * 5}px)`;
        });
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pointermove", look, { passive: true });
    return () => {
      window.removeEventListener("pointermove", look);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={bar}
        aria-hidden
        className="fixed inset-x-0 top-0 z-40 h-1.5 origin-left scale-x-0 bg-[linear-gradient(90deg,#4285f4_25%,#ea4335_25%_50%,#fbbc05_50%_75%,#34a853_75%)]"
      />
      <div ref={dock} className="w-full text-[#4285f4] max-sm:hidden">
        <Planet />
      </div>
      <div
        ref={flyer}
        className="pointer-events-none fixed left-0 top-0 z-10 hidden text-[#4285f4]"
      >
        <Planet />
      </div>
    </>
  );
}
