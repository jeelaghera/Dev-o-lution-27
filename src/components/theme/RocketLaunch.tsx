"use client";

import { useRef } from "react";
import { Rocket } from "lucide-react";
import { confetti } from "./confetti";

/** Back-to-top button that takes off. */
export function RocketLaunch() {
  const rocket = useRef<HTMLSpanElement>(null);

  const launch = (e: React.MouseEvent<HTMLButtonElement>) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still) {
      const box = e.currentTarget.getBoundingClientRect();
      confetti(box.left + box.width / 2, box.top + box.height / 2, 30);
      rocket.current?.animate(
        [
          { transform: "translateY(0)" },
          { transform: "translateY(12px)", offset: 0.2 },
          { transform: "translateY(-110vh)" },
        ],
        { duration: 1100, easing: "cubic-bezier(0.5, 0, 0.8, 0.4)" },
      );
    }
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={launch}
      className="group flex cursor-pointer items-center gap-3 border-3 border-black bg-[#ea4335] px-5 py-3 text-lg font-bold text-black min-[360px]:px-6 min-[360px]:text-xl shadow-[6px_6px_0_#f6f3ea] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_#f6f3ea]"
    >
      <span ref={rocket} aria-hidden className="relative z-40">
        <Rocket className="size-7 -rotate-45 group-hover:animate-bounce" />
      </span>
      Launch back to top
    </button>
  );
}
