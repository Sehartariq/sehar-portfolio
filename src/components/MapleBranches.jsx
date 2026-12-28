import MapleLeaf from "./MapleLeaf";
import "./MapleBranches.css";

// x, y: where the stem meets the twig. r: tilt in degrees. s: size. c: colour.
const LONG_LEAVES = [
  { x: 52, y: 47, r: 24, s: 0.62, c: "copper" },
  { x: 98, y: 64, r: -14, s: 0.72, c: "rust" },
  { x: 134, y: 26, r: -150, s: 0.46, c: "green" },
  { x: 150, y: 80, r: 18, s: 0.58, c: "amber" },
  { x: 120, y: 128, r: 30, s: 0.6, c: "russet" },
  { x: 96, y: 168, r: 8, s: 0.7, c: "copper" },
  { x: 138, y: 160, r: -34, s: 0.5, c: "green" },
  { x: 204, y: 92, r: -12, s: 0.68, c: "copper" },
  { x: 226, y: 48, r: -128, s: 0.46, c: "rust" },
  { x: 256, y: 104, r: 14, s: 0.54, c: "russet" },
  { x: 296, y: 118, r: -20, s: 0.66, c: "rust" },
  { x: 318, y: 82, r: -104, s: 0.44, c: "amber" },
  { x: 348, y: 138, r: -38, s: 0.52, c: "amber" },
  { x: 18, y: 128, r: 12, s: 0.6, c: "amber" },
  { x: 34, y: 196, r: -6, s: 0.56, c: "rust" },
];

const SHORT_LEAVES = [
  { x: 176, y: 54, r: 164, s: 0.44, c: "green" },
  { x: 106, y: 50, r: 62, s: 0.58, c: "amber" },
  { x: 188, y: 60, r: -16, s: 0.6, c: "copper" },
  { x: 142, y: 92, r: 38, s: 0.54, c: "russet" },
  { x: 116, y: 124, r: 16, s: 0.7, c: "rust" },
  { x: 170, y: 172, r: -10, s: 0.62, c: "amber" },
];

// d: the twig's path. w: how thick it is.
const LONG = {
  viewBox: "0 0 400 300",
  leaves: LONG_LEAVES,
  twigs: [
    { d: "M-20 22C50 40 110 66 190 84", w: 9 },
    { d: "M180 82C240 96 300 106 350 138", w: 5 },
    { d: "M88 60C112 88 124 124 98 170", w: 4 },
    { d: "M116 124C126 136 134 146 138 160", w: 2.5 },
    { d: "M104 64C114 44 122 34 134 26", w: 3 },
    { d: "M194 85C210 74 220 62 226 48", w: 3 },
    { d: "M284 112C298 104 310 94 318 82", w: 2.5 },
    { d: "M-10 30C10 70 26 130 34 196", w: 4 },
  ],
};

// Grows in from the right edge and dips down sooner than the long one.
const SHORT = {
  viewBox: "0 0 220 260",
  leaves: SHORT_LEAVES,
  twigs: [
    { d: "M236 14C196 40 156 66 116 124", w: 7 },
    { d: "M180 54C152 42 130 42 106 50", w: 3 },
    { d: "M152 82C168 110 174 140 170 172", w: 3.5 },
  ],
};

function Branch({ className, shape }) {
  return (
    <svg className={`maple-branch ${className}`} viewBox={shape.viewBox}>
      <g fill="none" stroke="var(--bark)" strokeLinecap="round">
        {shape.twigs.map((t) => (
          <path key={t.d} d={t.d} strokeWidth={t.w} />
        ))}
      </g>
      {shape.leaves.map((l, i) => (
        <g
          key={`${l.x}-${l.y}`}
          transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`}
          style={{ color: `var(--leaf-${l.c})` }}
        >
          <g className="maple-sway" style={{ animationDuration: `${3.4 + (i % 5) * 0.7}s`, animationDelay: `${-i * 0.9}s` }}>
            <MapleLeaf />
          </g>
        </g>
      ))}
    </svg>
  );
}

// Behind the page in day mode. A long branch and a short one frame the top of
// the page. The side ones only show where the margins are wide enough.
export default function MapleBranches() {
  return (
    <div className="maple-layer" aria-hidden="true">
      <Branch className="maple-top-left" shape={LONG} />
      <Branch className="maple-top-right" shape={SHORT} />
      <Branch className="maple-side maple-side-right" shape={LONG} />
      <Branch className="maple-side maple-side-left" shape={SHORT} />
    </div>
  );
}
