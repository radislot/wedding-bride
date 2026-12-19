import { EVENTS } from "@/data";
import { Img, Spark } from "./Ornaments";
const ROMAN = ["I", "II", "III", "IV", "V"];
/** One full screen per ritual; each new one slides over the last. */
export default function Scenes() {
  return (
    <section className="scenes" id="celebrations" aria-label="Wedding festivities">{EVENTS.map((e, i) => (
      <article key={e.name} className={`scene see ${e.art} ${e.flip ? "flip" : ""}`}>
        {e.bg !== "lotus" && <Img className="bg" f={e.bg} m={e.art === "kalash" ? "mandap" : e.bg} />}
        <div className="art" aria-hidden="true">
          {e.art === "ganesh" ? <i className="ink" /> : e.art === "hands" ? <><i className="hand l" /><i className="hand r" /></> : !["kalash", "mameru"].includes(e.art) && <img src={`/art/${e.art}.webp`} alt="" />}
        </div>
        <div className="txt">{e.art === "kalash" && <img className="pot" src="/art/kalash.svg" alt="" />}<div>
          <p className="kick"><em>{ROMAN[i]}</em><i /><span className="eyebrow">{e.time ? "Sunday, 7 February 2027" : "Blessings from the mosal"}</span></p>
          <h3>{e.name}</h3>{e.time && <p className="when">{e.time}</p>}<p className="desc">{e.line}</p>
          {e.at && <dl><dt className="eyebrow">Where</dt><dd>{e.at.name}</dd>{e.to && <><dt className="eyebrow">To</dt><dd>{e.to}</dd></>}</dl>}
          {e.at && <a className="btn" href={e.at.url} target="_blank" rel="noreferrer">Get directions<Spark /></a>}
        </div></div>
      </article>
    ))}</section>
  );
}
