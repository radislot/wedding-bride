const Svg = ({ box, d, className = "" }) => <svg className={`draw ${className}`} viewBox={box} aria-hidden="true">{d.map((p) => <path key={p} d={p} pathLength="1" />)}</svg>;
export const Lotus = (p) => <Svg {...p} box="0 0 80 48" d={["M40 4C48 14 48 30 40 44C32 30 32 14 40 4Z", "M40 44C28 42 18 32 16 18C27 21 36 30 40 44Z", "M40 44C52 42 62 32 64 18C53 21 44 30 40 44Z", "M40 44C24 46 10 40 2 30C16 28 30 34 40 44Z", "M40 44C56 46 70 40 78 30C64 28 50 34 40 44Z"]} />;
export const Divider = () => <Svg className="divider" box="0 0 240 24" d={["M0 12H96", "M144 12H240", "M120 2C126 8 126 16 120 22C114 16 114 8 120 2Z", "M120 22C110 21 103 15 101 8C110 9 117 14 120 22Z", "M120 22C130 21 137 15 139 8C130 9 123 14 120 22Z"]} />;
export const Frame = () => <Svg className="jharokha" box="0 0 300 400" d={["M14 386V120C14 74 46 46 84 38C94 18 120 8 150 6C180 8 206 18 216 38C254 46 286 74 286 120V386", "M26 374V124C26 84 54 60 88 52C98 34 122 22 150 20C178 22 202 34 212 52C246 60 274 84 274 124V374"]} />;
/** Carved window around the couple; the same two outlines cut the picture and draw the gold lines. */
const OUT = "M6 354V130C6 78 44 48 92 38C106 14 138 3 170 0C202 3 234 14 248 38C296 48 334 78 334 130V354Z", IN = "M18 342V134C18 88 54 62 98 52C111 32 142 18 170 16C198 18 229 32 242 52C286 62 322 88 322 134V342Z";
export const Win = ({ children }) => <div className="win">
  <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">{[["win-out", OUT], ["win-in", IN]].map(([id, d]) => <clipPath key={id} id={id} clipPathUnits="objectBoundingBox"><path d={d} transform="scale(.0029412 .0027778)" /></clipPath>)}</svg>
  <i className="back" /><div className="pic">{children}</div><Svg box="0 0 340 360" d={[OUT, IN]} />
  <img className="foot" src="/art/bloom-b.webp" alt="" loading="lazy" />
</div>;
export const Arch = () => <Svg className="arch" box="0 -6 200 266" d={["M8 258V122C8 84 30 62 56 54C62 37 76 27 91 24C95 13 100 6 100 1C100 6 105 13 109 24C124 27 138 37 144 54C170 62 192 84 192 122V258", "M22 258V126C22 94 40 76 62 69C67 54 79 45 92 42C96 32 100 26 100 22C100 26 104 32 108 42C121 45 133 54 138 69C160 76 178 94 178 126V258"]} />;
export const Spark = () => <svg className="spark" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0C5.400 3 7 4.600 10 5C7 5.400 5.400 7 5 10C4.600 7 3 5.400 0 5C3 4.600 4.600 3 5 0Z" /></svg>;

/** Picture with a portrait crop for phones where one exists. */
const CROPS = ["lake", "haveli", "night", "palace", "mameru"];
export const Img = ({ f, m = f, ...p }) => <picture>{(CROPS.includes(f) || m !== f) && <source media="(max-width: 809px)" srcSet={`/art/${m}-m.webp`} />}<img src={`/art/${f}.webp`} alt="" loading="lazy" {...p} /></picture>;
/** Flower border: one wide picture on large screens, corner pieces on phones. */
const NONE = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
export const Flowers = (p) => <div className="flora"><picture><source media="(max-width: 809px)" srcSet={NONE} /><img className="wide" src="/art/flowers.webp" alt="" {...p} /></picture>{["l", "r", "b"].map((k) => <picture key={k}><source media="(min-width: 810px)" srcSet={NONE} /><img className={`bl ${k}`} src={`/art/bloom-${k}.webp`} alt="" {...p} /></picture>)}</div>;
