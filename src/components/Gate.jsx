"use client";
import { useEffect, useRef, useState } from "react";
import { Frame, Lotus } from "./Ornaments";
/** First screen: Shri Ganesh. Sliding the wax seal to the lotus parts the two halves; a tap or Enter does it too. */
export default function Gate() {
  const [phase, setPhase] = useState("shut");
  const gate = useRef(null), track = useRef(null), drag = useRef(null), done = useRef(false);
  useEffect(() => { history.scrollRestoration = "manual"; scrollTo(0, 0); }, []);
  useEffect(() => { document.documentElement.classList.toggle("locked", phase === "shut"); }, [phase]);
  if (phase === "gone") return null;
  const put = (p) => gate.current.style.setProperty("--p", p);
  const hold = (on) => gate.current.classList.toggle("held", on);
  const open = () => {
    if (done.current) return;
    done.current = true; drag.current = null; hold(false); put(1);
    setTimeout(() => setPhase("open"), 450); setTimeout(() => setPhase("gone"), 2350);
  };
  const down = (e) => {
    if (done.current || drag.current) return;
    track.current.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, x: e.clientX, run: track.current.offsetWidth - track.current.querySelector(".seal").offsetWidth, p: 0, far: 0 }; hold(true);
  };
  const move = (e) => {
    const d = drag.current; if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x; d.far = Math.max(d.far, Math.abs(dx)); d.p = Math.min(1, Math.max(0, dx / d.run)); put(d.p);
    if (d.p === 1) open();
  };
  const up = (e) => {
    const d = drag.current; if (!d || d.id !== e.pointerId) return;
    if (e.type === "pointerup" && (d.p > 0.6 || d.far < 6)) return open();
    drag.current = null; hold(false); put(0);
  };
  return (
    <div ref={gate} className={`gate ${phase}`} role="dialog" aria-label="Shri Ganesh">
      <i className="half l" /><i className="half r" />
      <div className="gate-in seen"><div className="niche"><Frame /><img className="deva" src="/art/ganesha.webp" alt="Shri Ganesh, seated, in an orange dhoti and golden crown" width="1075" height="1400" fetchPriority="high" draggable="false" /></div>
        <p className="shlok" lang="sa">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।<br />निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥</p>
        <div className="slide" ref={track} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <i className="thread" /><span className="hint" aria-hidden="true">Slide to open</span><Lotus />
          <button className="seal" aria-label="Open the invitation" onClick={(e) => e.detail === 0 && open()}><img src="/art/seal.webp" alt="" draggable="false" /></button>
        </div></div>
    </div>
  );
}
