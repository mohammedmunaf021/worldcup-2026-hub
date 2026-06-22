// Tournament-wide schedule structure and key stage dates.

export const STAGES = [
  {
    id: "group",
    label: "Group Stage",
    dateRange: "Jun 11 – Jun 27",
    matches: 72,
    desc: "All 48 teams play three round-robin matches across 12 groups of four. Top two from each group advance automatically.",
  },
  {
    id: "r32",
    label: "Round of 32",
    dateRange: "Jun 28 – Jul 3",
    matches: 16,
    desc: "New stage introduced for the 48-team format. The 8 best third-placed teams join the 24 group winners and runners-up.",
  },
  {
    id: "r16",
    label: "Round of 16",
    dateRange: "Jul 4 – Jul 7",
    matches: 8,
    desc: "Straight knockout. Extra time and penalties decide any match level after 90 minutes.",
  },
  {
    id: "qf",
    label: "Quarterfinals",
    dateRange: "Jul 9 – Jul 11",
    matches: 4,
    desc: "Played at Boston, Los Angeles, Miami, and Kansas City.",
  },
  {
    id: "sf",
    label: "Semifinals",
    dateRange: "Jul 14 – Jul 15",
    matches: 2,
    desc: "Played at Dallas (Arlington) and Atlanta.",
  },
  {
    id: "bronze",
    label: "Third-Place Match",
    dateRange: "Jul 18",
    matches: 1,
    desc: "Miami Gardens, Florida.",
  },
  {
    id: "final",
    label: "The Final",
    dateRange: "Jul 19",
    matches: 1,
    desc: "MetLife Stadium, East Rutherford, New Jersey — featuring the first Super Bowl-style World Cup halftime show.",
  },
];

export const TIMELINE = [
  {
    date: "Jun 11",
    title: "Opening Match",
    desc: "Mexico 2–0 South Africa, Estadio Azteca, Mexico City — the Azteca's third World Cup opener, 16 years after 2010.",
    stageId: "group",
  },
  {
    date: "Jun 12",
    title: "USA's Campaign Begins",
    desc: "United States open with a win over Paraguay at Los Angeles Stadium, SoFi, Inglewood.",
    stageId: "group",
  },
  {
    date: "Jun 11 – 27",
    title: "Group Stage",
    desc: "72 matches across 12 groups. We are live in this stage right now.",
    stageId: "group",
    current: true,
  },
  {
    date: "Jun 28 – Jul 3",
    title: "Round of 32 Begins",
    desc: "The new knockout round created for the 48-team format — group winners, runners-up, and the best third-place sides collide.",
    stageId: "r32",
  },
  {
    date: "Jul 4 – 7",
    title: "Round of 16",
    desc: "Straight knockout football across nine venues.",
    stageId: "r16",
  },
  {
    date: "Jul 9 – 11",
    title: "Quarterfinals",
    desc: "Four matches at Boston, Los Angeles, Miami, and Kansas City.",
    stageId: "qf",
  },
  {
    date: "Jul 14 – 15",
    title: "Semifinals",
    desc: "Dallas (Arlington) and Atlanta host the final four.",
    stageId: "sf",
  },
  {
    date: "Jul 18",
    title: "Third-Place Match",
    desc: "Miami Gardens, Florida.",
    stageId: "bronze",
  },
  {
    date: "Jul 19",
    title: "The Final",
    desc: "MetLife Stadium, East Rutherford, New Jersey. Kickoff 3pm ET.",
    stageId: "final",
  },
];

export const KNOCKOUT_VENUES = {
  qf: [
    { city: "Boston (Foxborough)", stadiumId: "gillette" },
    { city: "Los Angeles (Inglewood)", stadiumId: "sofi" },
    { city: "Miami Gardens", stadiumId: "hardrock" },
    { city: "Kansas City", stadiumId: "arrowhead" },
  ],
  sf: [
    { city: "Dallas (Arlington)", stadiumId: "att" },
    { city: "Atlanta", stadiumId: "mercedes" },
  ],
  bronze: [{ city: "Miami Gardens", stadiumId: "hardrock" }],
  final: [{ city: "East Rutherford, NJ", stadiumId: "metlife" }],
};
