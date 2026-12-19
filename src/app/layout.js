import { Cormorant_Garamond, Great_Vibes, Instrument_Serif, Manrope, Marcellus, Tiro_Devanagari_Sanskrit } from "next/font/google";
import "./globals.css";
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--serif" });
const script = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--script" });
const sans = Manrope({ subsets: ["latin"], variable: "--sans" });
const names = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--names" });
const caps = Marcellus({ subsets: ["latin"], weight: "400", variable: "--caps" });
const deva = Tiro_Devanagari_Sanskrit({ weight: "400", subsets: ["devanagari"], variable: "--deva" });
export const metadata = {
  title: "Aditya & Vidhi, 7 February 2027",
  description: "You are invited. Sunday, 7 February 2027, Ahmedabad.",
  robots: { index: false, follow: false }, // names and phone numbers: keep out of search engines
};
export const viewport = { themeColor: "#0f1b40", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }) {
  return <html lang="en" className={`${serif.variable} ${script.variable} ${sans.variable} ${deva.variable} ${names.variable} ${caps.variable}`}><body>{children}</body></html>;
}
