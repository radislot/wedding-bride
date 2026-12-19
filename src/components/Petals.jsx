export default function Petals({ n = 16 }) {
  return <div className="petals" aria-hidden="true">{Array.from({ length: n }, (_, i) => <svg key={i} viewBox="0 0 10 14" style={{ left: `${(i * 37 + 7) % 100}%`, width: 9 + (i * 5) % 9, "--sway": `${(i * 29) % 90 - 10}px`, animationDuration: `${13 + (i % 3) * 3}s`, animationDelay: `${-i * 1.9}s`, fill: i % 2 ? "#fff3d6" : "#f2a12e" }}><path d="M5 0C8.500 3 9.500 8 5 14C.500 8 1.500 3 5 0Z" /></svg>)}</div>;
}
