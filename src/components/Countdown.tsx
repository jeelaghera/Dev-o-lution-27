"use client";

import { useEffect, useState } from "react";

// 25 December 2026, 00:00 (visitor's local time)
const TARGET = new Date(2026, 11, 25, 0, 0, 0).getTime();

const BLOCKS = [
  "bg-[#4285f4] -rotate-2",
  "bg-[#ea4335] rotate-2",
  "bg-[#fbbc05] -rotate-1",
  "bg-[#34a853] rotate-1",
];

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    { label: "Days", value: Math.floor(s / 86400) },
    { label: "Hours", value: Math.floor((s % 86400) / 3600) },
    { label: "Minutes", value: Math.floor((s % 3600) / 60) },
    { label: "Seconds", value: s % 60 },
  ];
}

export function Countdown() {
  // null until mounted, so server and client markup match
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setLeft(TARGET - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (left !== null && left <= 0) {
    return (
      <p className="-rotate-1 border-3 border-black bg-[#34a853] px-8 py-3 text-xl font-bold text-black shadow-[6px_6px_0_#f6f3ea]">
        The wait is over 🚀
      </p>
    );
  }

  const items = left === null ? parts(0) : parts(left);

  return (
    <div
      role="timer"
      aria-label="Countdown to 25 December"
      className="flex w-full max-w-[24rem] gap-2.5 sm:w-auto sm:max-w-none sm:gap-5"
    >
      {items.map(({ label, value }, i) => (
        <div
          key={label}
          className={`${BLOCKS[i]} flex min-w-0 flex-1 flex-col items-center border-3 border-black py-3 text-black shadow-[5px_5px_0_#f6f3ea] sm:w-24 sm:flex-none`}
        >
          <span className="text-4xl font-bold tabular-nums">
            {left === null ? "--" : String(value).padStart(2, "0")}
          </span>
          <span className="text-[0.7rem] font-bold min-[360px]:text-[0.8rem] sm:text-sm">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
