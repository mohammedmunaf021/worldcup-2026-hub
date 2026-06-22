// 2026 FIFA World Cup — 48 teams, 12 groups of 4
// Confederations: UEFA, CONMEBOL, CONCACAF, CAF, AFC, OFC
// Data reflects the Dec 5, 2025 Kennedy Center final draw.

export const CONFEDERATIONS = {
  UEFA: { name: "UEFA", full: "Europe", color: "#c9a449" },
  CONMEBOL: { name: "CONMEBOL", full: "South America", color: "#6fb3d2" },
  CONCACAF: { name: "CONCACAF", full: "North & Central America", color: "#5b7fd6" },
  CAF: { name: "CAF", full: "Africa", color: "#cc7a4b" },
  AFC: { name: "AFC", full: "Asia", color: "#4fae8a" },
  OFC: { name: "OFC", full: "Oceania", color: "#9b7fd1" },
};

// Each team: code (ISO-ish 3 letter), name, flag emoji, confederation, fifaRank (Nov 2025 ranking used for seeding pots), host flag, debut flag, pot
export const TEAMS = {
  // Group A
  MEX: { code: "MEX", name: "Mexico", flag: "🇲🇽", confederation: "CONCACAF", group: "A", host: true, pot: 1, fifaRank: 14 },
  KOR: { code: "KOR", name: "South Korea", flag: "🇰🇷", confederation: "AFC", group: "A", pot: 3, fifaRank: 23 },
  CZE: { code: "CZE", name: "Czechia", flag: "🇨🇿", confederation: "UEFA", group: "A", pot: 4, fifaRank: 41, debut: false },
  RSA: { code: "RSA", name: "South Africa", flag: "🇿🇦", confederation: "CAF", group: "A", pot: 2, fifaRank: 60 },

  // Group B
  CAN: { code: "CAN", name: "Canada", flag: "🇨🇦", confederation: "CONCACAF", group: "B", host: true, pot: 1, fifaRank: 31 },
  CHE: { code: "CHE", name: "Switzerland", flag: "🇨🇭", confederation: "UEFA", group: "B", pot: 2, fifaRank: 19 },
  BIH: { code: "BIH", name: "Bosnia & Herzegovina", flag: "🇧🇦", confederation: "UEFA", group: "B", pot: 4, fifaRank: 47 },
  QAT: { code: "QAT", name: "Qatar", flag: "🇶🇦", confederation: "AFC", group: "B", pot: 3, fifaRank: 35 },

  // Group C
  BRA: { code: "BRA", name: "Brazil", flag: "🇧🇷", confederation: "CONMEBOL", group: "C", pot: 1, fifaRank: 6 },
  MAR: { code: "MAR", name: "Morocco", flag: "🇲🇦", confederation: "CAF", group: "C", pot: 2, fifaRank: 12 },
  SCO: { code: "SCO", name: "Scotland", flag: "🏴", confederation: "UEFA", group: "C", pot: 3, fifaRank: 32 },
  HAI: { code: "HAI", name: "Haiti", flag: "🇭🇹", confederation: "CONCACAF", group: "C", pot: 4, fifaRank: 85, debut: false },

  // Group D
  USA: { code: "USA", name: "United States", flag: "🇺🇸", confederation: "CONCACAF", group: "D", host: true, pot: 1, fifaRank: 16 },
  AUS: { code: "AUS", name: "Australia", flag: "🇦🇺", confederation: "AFC", group: "D", pot: 2, fifaRank: 26 },
  PRY: { code: "PRY", name: "Paraguay", flag: "🇵🇾", confederation: "CONMEBOL", group: "D", pot: 3, fifaRank: 33 },
  TUR: { code: "TUR", name: "Türkiye", flag: "🇹🇷", confederation: "UEFA", group: "D", pot: 4, fifaRank: 24 },

  // Group E
  DEU: { code: "DEU", name: "Germany", flag: "🇩🇪", confederation: "UEFA", group: "E", pot: 1, fifaRank: 11 },
  CIV: { code: "CIV", name: "Ivory Coast", flag: "🇨🇮", confederation: "CAF", group: "E", pot: 3, fifaRank: 38 },
  ECU: { code: "ECU", name: "Ecuador", flag: "🇪🇨", confederation: "CONMEBOL", group: "E", pot: 2, fifaRank: 25 },
  CUW: { code: "CUW", name: "Curaçao", flag: "🇨🇼", confederation: "CONCACAF", group: "E", pot: 4, fifaRank: 82, debut: true },

  // Group F
  NLD: { code: "NLD", name: "Netherlands", flag: "🇳🇱", confederation: "UEFA", group: "F", pot: 1, fifaRank: 7 },
  JPN: { code: "JPN", name: "Japan", flag: "🇯🇵", confederation: "AFC", group: "F", pot: 2, fifaRank: 17 },
  SWE: { code: "SWE", name: "Sweden", flag: "🇸🇪", confederation: "UEFA", group: "F", pot: 3, fifaRank: 28 },
  TUN: { code: "TUN", name: "Tunisia", flag: "🇹🇳", confederation: "CAF", group: "F", pot: 4, fifaRank: 44 },

  // Group G
  BEL: { code: "BEL", name: "Belgium", flag: "🇧🇪", confederation: "UEFA", group: "G", pot: 2, fifaRank: 13 },
  EGY: { code: "EGY", name: "Egypt", flag: "🇪🇬", confederation: "CAF", group: "G", pot: 3, fifaRank: 34 },
  IRN: { code: "IRN", name: "Iran", flag: "🇮🇷", confederation: "AFC", group: "G", pot: 4, fifaRank: 20 },
  NZL: { code: "NZL", name: "New Zealand", flag: "🇳🇿", confederation: "OFC", group: "G", pot: 1, fifaRank: 85 },

  // Group H
  ESP: { code: "ESP", name: "Spain", flag: "🇪🇸", confederation: "UEFA", group: "H", pot: 1, fifaRank: 1 },
  URY: { code: "URY", name: "Uruguay", flag: "🇺🇾", confederation: "CONMEBOL", group: "H", pot: 2, fifaRank: 15 },
  SAU: { code: "SAU", name: "Saudi Arabia", flag: "🇸🇦", confederation: "AFC", group: "H", pot: 3, fifaRank: 56 },
  CPV: { code: "CPV", name: "Cabo Verde", flag: "🇨🇻", confederation: "CAF", group: "H", pot: 4, fifaRank: 70, debut: true },

  // Group I
  FRA: { code: "FRA", name: "France", flag: "🇫🇷", confederation: "UEFA", group: "I", pot: 1, fifaRank: 3 },
  NOR: { code: "NOR", name: "Norway", flag: "🇳🇴", confederation: "UEFA", group: "I", pot: 2, fifaRank: 18 },
  SEN: { code: "SEN", name: "Senegal", flag: "🇸🇳", confederation: "CAF", group: "I", pot: 3, fifaRank: 21 },
  IRQ: { code: "IRQ", name: "Iraq", flag: "🇮🇶", confederation: "AFC", group: "I", pot: 4, fifaRank: 58 },

  // Group J
  ARG: { code: "ARG", name: "Argentina", flag: "🇦🇷", confederation: "CONMEBOL", group: "J", pot: 1, fifaRank: 2, defendingChampion: true },
  AUT: { code: "AUT", name: "Austria", flag: "🇦🇹", confederation: "UEFA", group: "J", pot: 2, fifaRank: 22 },
  ALG: { code: "ALG", name: "Algeria", flag: "🇩🇿", confederation: "CAF", group: "J", pot: 3, fifaRank: 36 },
  JOR: { code: "JOR", name: "Jordan", flag: "🇯🇴", confederation: "AFC", group: "J", pot: 4, fifaRank: 67, debut: true },

  // Group K
  PRT: { code: "PRT", name: "Portugal", flag: "🇵🇹", confederation: "UEFA", group: "K", pot: 1, fifaRank: 5 },
  COL: { code: "COL", name: "Colombia", flag: "🇨🇴", confederation: "CONMEBOL", group: "K", pot: 2, fifaRank: 10 },
  UZB: { code: "UZB", name: "Uzbekistan", flag: "🇺🇿", confederation: "AFC", group: "K", pot: 4, fifaRank: 61, debut: true },
  COD: { code: "COD", name: "DR Congo", flag: "🇨🇩", confederation: "CAF", group: "K", pot: 3, fifaRank: 49 },

  // Group L
  ENG: { code: "ENG", name: "England", flag: "🏴", confederation: "UEFA", group: "L", pot: 1, fifaRank: 4 },
  HRV: { code: "HRV", name: "Croatia", flag: "🇭🇷", confederation: "UEFA", group: "L", pot: 2, fifaRank: 9 },
  GHA: { code: "GHA", name: "Ghana", flag: "🇬🇭", confederation: "CAF", group: "L", pot: 3, fifaRank: 37 },
  PAN: { code: "PAN", name: "Panama", flag: "🇵🇦", confederation: "CONCACAF", group: "L", pot: 4, fifaRank: 39 },
};

export const GROUP_LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];

export function teamsByGroup(letter) {
  return Object.values(TEAMS).filter((t) => t.group === letter);
}

export function getTeam(code) {
  return TEAMS[code];
}

export const HOST_TEAMS = ["MEX", "CAN", "USA"];
export const DEBUT_TEAMS = ["CPV", "CUW", "JOR", "UZB"];
export const DEFENDING_CHAMPION = "ARG";
