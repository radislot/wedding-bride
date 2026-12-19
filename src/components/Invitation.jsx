"use client";
import { useEffect, useState } from "react";
import { COUPLE, DEAR, EVENTS, HALL, HOME, PHONES } from "@/data";
import { Arch, Divider, Flowers, Img, Lotus, Spark, Win } from "./Ornaments";
import Countdown from "./Countdown";
import Gate from "./Gate";
import Music from "./Music";
import Scratch from "./Scratch";
import Petals from "./Petals";
import Scenes from "./Scenes";

const DATE = "Sunday, 7 February 2027", CALL = `tel:+91${PHONES[0][1]}`;
const Btn = ({ children, ...p }) => <a className="btn" {...p}>{children}<Spark /></a>;

/** Section title whose letters come into focus one by one. */
function Title({ eyebrow, children, sub }) {
  let n = 0;
  return (
    <header className="head see"><p className="eyebrow">{eyebrow}</p>
      <h2 aria-label={children}>{children.split(" ").map((w, i) => <span key={i} aria-hidden="true">{[...w].map((c, j) => <i key={j} style={{ "--d": `${n++ * 35}ms` }}>{c}</i>)}</span>)}</h2>
      {sub && <p className="sub">{sub}</p>}
    </header>
  );
}

function saveDate() {
  const body = EVENTS.map((e) => [e.time, e.name].filter(Boolean).join(" ")).join("\\n");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Aditya Vidhi//Wedding//EN", "BEGIN:VEVENT", "UID:aditya-vidhi-20270207", "DTSTAMP:20261218T000000Z", "DTSTART:20270207T123000Z", "SUMMARY:Aditya & Vidhi: Hast Melap", "LOCATION:Maneklal Smruti Hall\\, Radhaswami Road\\, Ranip\\, Ahmedabad", `DESCRIPTION:${body}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "aditya-vidhi-wedding.ics"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export default function Invitation() {
  const [to, setTo] = useState("");
  useEffect(() => {
    const raf = requestAnimationFrame(() => setTo((new URLSearchParams(location.search).get("to") || "").slice(0, 60)));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); } }), { threshold: 0.2 });
    document.querySelectorAll(".see").forEach((e) => io.observe(e));
    // the elephant walks in once its screen is at least half in view, and again on every return
    const el = new IntersectionObserver(([e]) => { if (e.intersectionRatio >= 0.5) e.target.classList.add("walk"); else if (!e.isIntersecting) e.target.classList.remove("walk"); }, { threshold: [0, 0.5] });
    document.querySelectorAll(".scene.elephant").forEach((e) => el.observe(e));
    // a pinned screen taller than the window sticks by its bottom edge, so nothing is cut off
    const pins = [...document.querySelectorAll(".pin")], fit = () => pins.forEach((p) => { p.style.top = `${Math.min(0, innerHeight - p.offsetHeight)}px`; });
    const ro = new ResizeObserver(fit); pins.forEach((p) => ro.observe(p)); addEventListener("resize", fit); fit();
    // parallax: each [data-p] layer drifts by its own factor while its section passes
    const layers = matchMedia("(prefers-reduced-motion: reduce)").matches ? [] : [...document.querySelectorAll("[data-p]")];
    let id = 0;
    const run = () => { id = 0; layers.forEach((l) => { const b = l.parentElement.getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight) l.style.translate = `0 ${(-b.top * l.dataset.p).toFixed(1)}px`; }); };
    const on = () => { id ||= requestAnimationFrame(run); }; run(); addEventListener("scroll", on, { passive: true });
    return () => { cancelAnimationFrame(raf); cancelAnimationFrame(id); io.disconnect(); el.disconnect(); ro.disconnect(); removeEventListener("resize", fit); removeEventListener("scroll", on); };
  }, []);

  const ticker = ["Save the date", "Celebrating love, family & forever", "07 · 02 · 2027", "Ahmedabad, Gujarat"];
  return (
    <>
      <Gate />
      <main>
      {/* opening screens stay put while the next one slides over them */}
      <div className="stack">
      <Scratch />
      <header className="pin hero">
        <div className="layer sky" data-p="0.35"><Img f="palace" loading="eager" /></div>
        <div className="layer flowers" data-p="0.06"><Flowers /></div>
        <Petals />
        <i className="shade" />
        <div className="hero-text">
          <div className="row"><p className="eyebrow">The wedding of</p><p className="eyebrow">Ahmedabad&ensp;·&ensp;Gujarat</p></div>
          <h1>Aditya &amp; Vidhi</h1>
          <div className="row low"><p className="dear">{to ? `Dear ${to}, you’re invited.` : "You’re invited."}</p><p className="eyebrow">{DATE}</p></div>
        </div>
      </header>

        <section className="pin save">
          <Flowers loading="lazy" />
          <div className="save-in see"><Title eyebrow="With the blessings of our families">Save the date</Title><Divider />
            <div className="date"><span>Sunday</span><b>7</b><span>6:00 PM</span></div>
            <p className="month">February 2027</p><p className="eyebrow">Samvat 2083, Maha Sud 1</p>
            <Countdown />
            <p className="where">{HALL.name}, Ahmedabad</p><button className="btn" onClick={saveDate}>Add to calendar<Spark /></button>
          </div>
        </section>

        <section className="pin families">
          <Flowers loading="lazy" />
          <Title eyebrow="With the blessings of">Our families</Title>
          <div className="union see">
            <Win><Img f="lake" /><img className="duet" src="/art/couple-groom-first.webp" alt="A groom in a cream sherwani and a bride in a red and gold lehenga, holding hands" width="673" height="723" /></Win>
            {COUPLE.map((c) => <article key={c.name} className="kin"><p className="eyebrow">{c.role}</p><h3>{c.name}</h3><p className="of">{c.of}</p><h4>{c.parents.map((n) => <span key={n}>{n}</span>)}</h4></article>)}
          </div>
          <p className="lead see">request the pleasure of your company<br />as they begin a life together</p>
          <div className="ticker" aria-hidden="true"><div>{[0, 1, 2, 3].flatMap((k) => ticker.map((t) => <span key={k + t}>{t}<Spark /></span>))}</div></div>
        </section>

        <section className="pin dear-ones">
          <Flowers loading="lazy" />
          <Title eyebrow="Close to his heart">The groom’s most special</Title>
          <div className="dears see">{DEAR.map((d) => <article key={d.name}><div><Lotus /><p className="eyebrow">{d.role}</p><h3>{d.name}</h3><p className="last">{d.last}</p></div></article>)}</div>
        </section>

        <Scenes />
      </div>

        <section className="venue" id="venue">
          <div className="layer" data-p="0.12"><Img f="haveli" /></div>
          <div className="card see"><div><Lotus /><p className="eyebrow">The venue</p><h2>Maneklal Smruti Hall</h2><p className="time">{HALL.full}</p><p className="small">Hast Melap at 6:00 PM, {DATE}.</p><Btn href={HALL.url} target="_blank" rel="noreferrer">Get directions</Btn></div></div>
        </section>

        <section className="guide" id="guide">
          <Title eyebrow="Guest information">Everything you need to know</Title><div className="see"><Divider /></div>
          <div className="infos">{[
            { big: "diya", small: "mandap", cap: "Where it begins", k: "Morning rituals", h: "At home, from 8:00 AM", p: HOME.full, a: <a className="pill" href={HOME.url} target="_blank" rel="noreferrer"><Spark />Get directions</a> },
            { big: "car", small: "lake", cap: "See you in Ahmedabad", k: "Your hosts", h: "Hariombhai & Ushaben Panchal", p: "and the Panchal family of Vitthalapur", a: PHONES.map(([g, n]) => <a key={n} className="pill" href={`tel:+91${n}`}><Spark />{g}</a>) },
          ].map((g, i) => (
            <article key={g.k} className={`info see ${i % 2 ? "flip" : ""}`}>
              <div className="duo"><div className="p1"><Img f={g.big} /></div><div className="p2"><Img f={g.small} /><p>{g.cap}</p></div></div>
              <div className="txt"><Img f="seal" className="wax" /><p className="eyebrow">{g.k}</p><h3>{g.h}</h3><p>{g.p}</p><div className="pills">{g.a}</div></div>
            </article>
          ))}</div>
        </section>

        <section className="rsvp" id="rsvp">
          <div className="layer" data-p="0.12"><Img f="lake" m="river" /></div>
          <div className="paper see"><Arch /><p className="eyebrow">RSVP</p><h2>Please confirm your attendance</h2><p className="sub">We cannot wait to celebrate with you. Give us a call, and we’ll save you a seat.</p>
            <div className="cta"><div><h3>7 February 2027</h3><button onClick={saveDate}>Add to calendar</button></div><Btn href={CALL}>Call to RSVP</Btn></div></div>
        </section>
      </main>

      <footer className="end">
        <div className="layer" data-p="0.12"><Img f="night" /></div><i className="shade" />
        <div className="end-text"><p className="eyebrow">With love</p><h2>We can’t wait to celebrate with you</h2><p className="sig">Aditya &amp; Vidhi</p><Btn href={CALL}>Call to RSVP</Btn>
          <div className="row"><p className="eyebrow">Aditya &amp; Vidhi</p><p className="eyebrow">07 · 02 · 2027</p><p className="eyebrow">Maneklal Smruti Hall, Ahmedabad</p></div>
          <p className="credit">Crafted by radislot’s founder</p></div>
      </footer>
      <Music />
    </>
  );
}
