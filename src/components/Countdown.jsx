"use client";
import { useEffect, useState } from "react";
import { WEDDING_AT } from "@/data";

const two = (n) => String(n).padStart(2, "0");
export default function Countdown() {
  const [s, set] = useState(null);
  useEffect(() => {
    const f = () => set(Math.max(0, Math.floor((new Date(WEDDING_AT) - Date.now()) / 1000)));
    f(); const id = setInterval(f, 1000); return () => clearInterval(id);
  }, []);
  if (s === 0) return <p className="big">Happily married</p>;
  const v = s === null ? [0, 0, 0, 0] : [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  return <div className="count" role="timer">{["Days", "Hours", "Mins", "Secs"].map((l, i) => <div key={l}><b>{two(v[i])}</b><span>{l}</span></div>)}</div>;
}
