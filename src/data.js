// All wording for the site lives here.
export const WEDDING_AT = "2027-02-07T18:00:00+05:30";
export const PHONES = [["93281 27128", "9328127128"], ["93281 26127", "9328126127"]];
export const map = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
export const HOME = { name: "41, Raykanagar Society, Chandlodia", full: "41, Raykanagar Society, near Lavanya Society, Chandlodia, Ahmedabad", url: map("Raykanagar Society, Chandlodia, Ahmedabad") };
export const HALL = { name: "Maneklal Smruti Hall, Ranip", full: "Radhaswami Road, Ranip, Ahmedabad", url: map("Maneklal Smruti Hall, Radhaswami Road, Ranip, Ahmedabad") };

export const EVENTS = [
  { name: "Ganesh Sthapana", time: "8:00 AM", line: "Every beginning belongs to Ganesha. We welcome him home first, and ask him to clear the path.", at: HOME, art: "ganesh", bg: "lotus" },
  { name: "Mandap Muhurt", time: "8:30 AM", line: "The mandap is raised and blessed: four pillars, one roof, and a great many marigolds.", at: HOME, art: "kalash", bg: "haveli", flip: true },
  // Mameru: add time: "…" and at: HOME (or HALL) here once fixed; the date, place and directions then appear by themselves
  { name: "Mameru", line: "Mama arrives with the panetar, jewellery, sweets and a heart full of blessings.", art: "mameru", bg: "mameru" },
  { name: "Jaan Prasthan", time: "3:00 PM", line: "The groom sets out with family, friends and the dhol. Dancing is expected.", at: HOME, to: HALL.name, art: "elephant", bg: "lake" },
  { name: "Hast Melap", time: "6:00 PM", line: "The antarpat is lowered, two hands are joined, and a new life begins.", at: HALL, art: "hands", bg: "night", flip: true },
];

export const COUPLE = [
  { role: "The groom", name: "Aditya", of: "Son of", parents: ["Ushaben &", "Hariombhai Gordhandas Panchal"] },
  { role: "The bride", name: "Vidhi", of: "Daughter of", parents: ["Nayanaben &", "Kanaiyalal Dhanjibhai Panchal"] },
];

/** The groom's sister and her family. */
export const DEAR = [
  { name: "Sandip", last: "Pitroda", role: "Jijaji" },
  { name: "Rinkal", last: "Pitroda", role: "Sister" },
  { name: "Aarya", last: "Pitroda", role: "Nephew" },
];
