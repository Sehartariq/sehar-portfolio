// One maple leaf, tip pointing down, with the end of its stem at (0, 0)
// so it can hang from a branch. About 100 units wide and 140 tall.
const HALF = [
  [7, 36], [20, 27], [30, 32], [31, 40], [48, 40],
  [43, 50], [49, 55], [35, 63],
  [46, 72], [55, 70], [60, 74], [57, 82], [62, 90],
  [48, 90], [43, 97], [33, 90], [18, 84],
  [20, 98], [27, 103], [19, 111], [18, 120], [10, 119],
];

const right = HALF.map(([x, y]) => `L${x} ${y}`).join("");
const left = [...HALF].reverse().map(([x, y]) => `L${-x} ${y}`).join("");

const BLADE = `M0 38${right}L0 140${left}Z`;
const VEINS =
  "M0 40V126M0 42L50 82M0 42L-50 82M0 41L38 45M0 41L-38 45M0 76L14 94M0 76L-14 94";

export default function MapleLeaf() {
  return (
    <>
      <path d="M0 0Q3 20 0 42" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d={BLADE} fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <path d={VEINS} fill="none" stroke="#fff6e0" strokeOpacity="0.4" strokeWidth="1.6" strokeLinecap="round" />
    </>
  );
}
