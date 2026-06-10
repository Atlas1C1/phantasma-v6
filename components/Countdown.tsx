"use client";

import { useEffect, useState } from "react";

const START_SECONDS = 72 * 3600;

function format(total: number): string {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

export default function Countdown() {
  const [seconds, setSeconds] = useState(START_SECONDS);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSeconds((v) => (v > 0 ? v - 1 : START_SECONDS));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="pass-timer" aria-label="Time remaining">
      {format(seconds)}
    </span>
  );
}