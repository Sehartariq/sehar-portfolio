import { LEAF_HALF, LEAF_VEINS } from "../data/leaf";

const right = LEAF_HALF.map(([x, y]) => `L${x} ${y}`).join("");
const left = [...LEAF_HALF].reverse().map(([x, y]) => `L${-x} ${y}`).join("");

const SHADE = `M0 38${right}L0 140Z`;
const BLADE = `M0 38${right}L0 140${left}Z`;
const VEINS = LEAF_VEINS.map(([a, b]) => `M${a}L${b}`).join("");

export default function MapleLeaf() {
  return (
    <>
      <path d="M0 0Q3 20 0 42" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d={BLADE} fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <path d={SHADE} fill="#4a2816" fillOpacity="0.14" />
      <path d={VEINS} fill="none" stroke="#fff6e0" strokeOpacity="0.4" strokeWidth="1.6" strokeLinecap="round" />
    </>
  );
}
