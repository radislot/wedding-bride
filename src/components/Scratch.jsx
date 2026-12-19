"use client";
import { useEffect, useRef, useState } from "react";
import Petals from "./Petals";
import { Divider, Spark } from "./Ornaments";
/** Gold foil card: scratch to reveal the names and the date. */
export default function Scratch() {
  const cv = useRef(null), [done, setDone] = useState(false);
  useEffect(() => {
    const c = cv.current, x = c.getContext("2d", { willReadFrequently: true }), w = (c.width = c.clientWidth * 2), h = (c.height = c.clientHeight * 2);
    const g = x.createLinearGradient(0, 0, w, h); ["#e9d3a2", "#d2ab68", "#f3e4c0", "#c99f5c", "#e6cc98"].forEach((k, i) => g.addColorStop(i / 4, k)); x.fillStyle = g; x.fillRect(0, 0, w, h);
    let last = null, n = 0, live = true; const seal = new Image();
    const css = getComputedStyle(document.documentElement), label = () => {
      if (!live || n) return; x.fillStyle = "#3b2f27"; x.textAlign = "center"; const s = w * 0.2; if (seal.naturalWidth) x.drawImage(seal, w / 2 - s / 2, h * 0.28, s, s);
      x.font = `italic 400 ${w * 0.105}px ${css.getPropertyValue("--serif")}`; x.fillText("Scratch here", w / 2, h * 0.56);
    };
    seal.onload = () => document.fonts.ready.then(label); seal.src = "/art/seal.webp";
    const at = (e) => { const b = c.getBoundingClientRect(); return [((e.clientX - b.left) / b.width) * w, ((e.clientY - b.top) / b.height) * h]; };
    const down = (e) => { last = at(e); c.setPointerCapture(e.pointerId); }, up = () => { last = null; };
    const move = (e) => {
      if (!last) return; const p = at(e); n++;
      x.globalCompositeOperation = "destination-out"; x.lineWidth = w * 0.16; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(...last); x.lineTo(...p); x.stroke(); last = p;
      if (n % 12 === 0) { const d = x.getImageData(0, 0, w, h).data; let k = 0, t = 0; for (let i = 3; i < d.length; i += 4 * 97) { t++; if (!d[i]) k++; } if (k / t > 0.42) setDone(true); }
    };
    const evs = [["pointerdown", down], ["pointermove", move], ["pointerup", up], ["pointercancel", up]]; evs.forEach(([k, f]) => c.addEventListener(k, f));
    return () => { live = false; evs.forEach(([k, f]) => c.removeEventListener(k, f)); };
  }, []);
  return (
    <section className={`pin scratch ${done ? "done" : ""}`}>
      <div className="sc-text seen"><p className="eyebrow">{done ? "Save the date" : "Before we begin"}</p><h2>{done ? "We are so glad you are here" : "There is something we would like to share"}</h2><Divider /><p className="sub">{done ? "Scroll on, the day is waiting." : "Gently scratch the gold with your finger or mouse."}</p>{!done && <button className="btn" onClick={() => setDone(true)}>Reveal it for me<Spark /></button>}</div>
      <div className="foil"><div className="foil-in"><p className="eyebrow">The wedding of</p><p className="nm">Aditya<b>&amp;</b>Vidhi</p><p className="eyebrow">7 February 2027</p></div><canvas ref={cv} aria-hidden="true" /></div>
      {done && <Petals n={26} />}
    </section>
  );
}
