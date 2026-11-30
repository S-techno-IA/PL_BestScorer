const DEFAULT_LOGO = "/logos/Premier-League-logo.png";

// Clé = nom du club normalisé (minuscules, lettres uniquement) -> fichier dans /public/logos
const LOGOS_BY_NAME: [string, string][] = [
  ["arsenal", "arsenal.png"],
  ["astonvilla", "astonVilla.png"],
  ["bournemouth", "bournemouth.png"],
  ["brentford", "brentford.png"],
  ["chelsea", "chealsea-logo.png"],
  ["crystalpalace", "crystal.png"],
  ["everton", "everton.png"],
  ["fulham", "fulham.png"],
  ["leicester", "leicester.png"],
  ["liverpool", "liverpool.png"],
  ["manchestercity", "manchesterCity.png"],
  ["manchesterunited", "manchesterU.png"],
  ["newcastle", "newcastle.png"],
  ["nottingham", "nottingham.png"],
  ["tottenham", "tottenham.png"],
  ["westham", "westham.png"],
  ["wolverhampton", "Wolves.png"],
  ["wolves", "Wolves.png"],
];

// Codes courts (short_name) habituels
const LOGOS_BY_CODE: Record<string, string> = {
  ars: "arsenal.png",
  avl: "astonVilla.png",
  bou: "bournemouth.png",
  bre: "brentford.png",
  che: "chealsea-logo.png",
  cry: "crystal.png",
  eve: "everton.png",
  ful: "fulham.png",
  lei: "leicester.png",
  liv: "liverpool.png",
  mci: "manchesterCity.png",
  mun: "manchesterU.png",
  new: "newcastle.png",
  nfo: "nottingham.png",
  not: "nottingham.png",
  tot: "tottenham.png",
  whu: "westham.png",
  wol: "Wolves.png",
};

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z]/g, "");
}

export function getTeamLogoUrl(shortName: string, name?: string): string {
  if (name) {
    const cleanName = normalize(name);
    const match = LOGOS_BY_NAME.find(([key]) => cleanName.includes(key));
    if (match) return `/logos/${match[1]}`;
  }

  const file = LOGOS_BY_CODE[normalize(shortName)];
  return file ? `/logos/${file}` : DEFAULT_LOGO;
}

export { DEFAULT_LOGO };
