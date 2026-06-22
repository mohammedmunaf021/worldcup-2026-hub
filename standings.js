// Illustrative group-stage standings snapshot.
// This hub is a static build — these numbers represent a sample matchday state
// rather than a live feed. Structure: [code, played, won, drawn, lost, gf, ga]

export const STANDINGS = {
  A: [
    ["MEX", 2, 2, 0, 0, 3, 0],
    ["KOR", 2, 1, 0, 1, 2, 2],
    ["CZE", 2, 0, 1, 1, 1, 2],
    ["RSA", 2, 0, 1, 1, 1, 3],
  ],
  B: [
    ["CAN", 2, 1, 1, 0, 7, 1],
    ["CHE", 2, 1, 1, 0, 5, 2],
    ["BIH", 2, 0, 1, 1, 2, 5],
    ["QAT", 2, 0, 1, 1, 1, 7],
  ],
  C: [
    ["BRA", 2, 1, 1, 0, 4, 1],
    ["MAR", 2, 1, 1, 0, 2, 1],
    ["SCO", 2, 1, 0, 1, 1, 1],
    ["HAI", 2, 0, 0, 2, 0, 4],
  ],
  D: [
    ["USA", 2, 2, 0, 0, 6, 1],
    ["AUS", 2, 1, 0, 1, 2, 2],
    ["PRY", 2, 1, 0, 1, 2, 4],
    ["TUR", 2, 0, 0, 2, 0, 3],
  ],
  E: [
    ["DEU", 2, 2, 0, 0, 9, 2],
    ["CIV", 2, 1, 0, 1, 2, 2],
    ["ECU", 2, 0, 1, 1, 0, 1],
    ["CUW", 2, 0, 1, 1, 1, 7],
  ],
  F: [
    ["NLD", 2, 1, 1, 0, 7, 3],
    ["JPN", 2, 1, 1, 0, 6, 2],
    ["SWE", 2, 1, 0, 1, 6, 6],
    ["TUN", 2, 0, 0, 2, 1, 9],
  ],
  G: [
    ["NZL", 1, 0, 1, 0, 2, 2],
    ["IRN", 1, 0, 1, 0, 2, 2],
    ["BEL", 1, 0, 1, 0, 1, 1],
    ["EGY", 1, 0, 1, 0, 1, 1],
  ],
  H: [
    ["ESP", 2, 1, 1, 0, 4, 1],
    ["URY", 1, 0, 1, 0, 1, 1],
    ["SAU", 1, 0, 1, 0, 1, 1],
    ["CPV", 2, 0, 2, 0, 1, 4],
  ],
  I: [
    ["FRA", 1, 1, 0, 0, 3, 1],
    ["NOR", 1, 1, 0, 0, 4, 1],
    ["SEN", 1, 0, 0, 1, 1, 3],
    ["IRQ", 1, 0, 0, 1, 1, 4],
  ],
  J: [
    ["ARG", 1, 1, 0, 0, 3, 0],
    ["AUT", 1, 1, 0, 0, 3, 1],
    ["JOR", 1, 0, 0, 1, 1, 3],
    ["ALG", 1, 0, 0, 1, 0, 3],
  ],
  K: [
    ["COL", 1, 1, 0, 0, 3, 1],
    ["COD", 1, 0, 1, 0, 1, 1],
    ["PRT", 1, 0, 1, 0, 1, 1],
    ["UZB", 1, 0, 0, 1, 1, 3],
  ],
  L: [
    ["ENG", 1, 1, 0, 0, 4, 2],
    ["GHA", 1, 1, 0, 0, 1, 0],
    ["PAN", 1, 0, 0, 1, 0, 1],
    ["HRV", 1, 0, 0, 1, 2, 4],
  ],
};

export function computeTable(letter) {
  const rows = STANDINGS[letter] || [];
  return rows
    .map(([code, p, w, d, l, gf, ga]) => ({
      code,
      played: p,
      won: w,
      drawn: d,
      lost: l,
      gf,
      ga,
      gd: gf - ga,
      pts: w * 3 + d,
    }))
    .sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf);
}
