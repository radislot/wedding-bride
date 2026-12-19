"use client";
import { useEffect, useRef, useState } from "react";
/** Background shehnai on loop. Browsers mute pages until the guest touches them, so if the first try is refused it starts on the first touch. */
export default function Music() {
  const el = useRef(null), want = useRef(true), [on, setOn] = useState(false);
  useEffect(() => {
    const a = el.current, evs = ["pointerdown", "pointerup", "touchend", "click", "keydown"];
    const start = () => { if (want.current && a.paused && !document.hidden) a.play().catch(() => {}); };
    const touch = (e) => { if (!e.target.closest?.(".music")) start(); };
    const off = () => evs.forEach((k) => removeEventListener(k, touch, true));
    const sync = () => { setOn(!a.paused); }, playing = () => { off(); sync(); };
    const hide = () => { if (document.hidden) a.pause(); else start(); };
    a.volume = 0.8; evs.forEach((k) => addEventListener(k, touch, true));
    a.addEventListener("playing", playing); a.addEventListener("pause", sync); document.addEventListener("visibilitychange", hide); start();
    return () => { off(); a.removeEventListener("playing", playing); a.removeEventListener("pause", sync); document.removeEventListener("visibilitychange", hide); a.pause(); };
  }, []);
  const toggle = () => { const a = el.current; want.current = a.paused; if (a.paused) a.play().catch(() => {}); else a.pause(); };
  return (
    <>
      <audio ref={el} src="/audio/shehnai.mp3?v=3" loop preload="auto" />
      <button className={`music ${on ? "on" : ""}`} onClick={toggle} aria-label={on ? "Turn music off" : "Turn music on"}><i /><i /><i /><i /></button>
    </>
  );
}
