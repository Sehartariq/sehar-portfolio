import MapleLeaf from "./MapleLeaf";
import "./MapleBranches.css";

// x, y: where the stem meets the twig. r: tilt in degrees. s: size. c: colour.
const LEAVES = [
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

function Branch({ className }) {
  return (
    <svg className={`maple-branch ${className}`} viewBox="0 0 400 300">
      <g fill="none" stroke="var(--bark)" strokeLinecap="round">
        <path d="M-20 22C50 40 110 66 190 84" strokeWidth="9" />
        <path d="M180 82C240 96 300 106 350 138" strokeWidth="5" />
        <path d="M88 60C112 88 124 124 98 170" strokeWidth="4" />
        <path d="M116 124C126 136 134 146 138 160" strokeWidth="2.5" />
        <path d="M104 64C114 44 122 34 134 26" strokeWidth="3" />
        <path d="M194 85C210 74 220 62 226 48" strokeWidth="3" />
        <path d="M284 112C298 104 310 94 318 82" strokeWidth="2.5" />
        <path d="M-10 30C10 70 26 130 34 196" strokeWidth="4" />
      </g>
      {LEAVES.map((l, i) => (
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

// Behind the page in day mode. The big pair frames the top of the page. The
// small ones only show where the side margins are wide enough to hold them.
export default function MapleBranches() {
  return (
    <div className="maple-layer" aria-hidden="true">
      <Branch className="maple-top-left" />
      <Branch className="maple-top-right" />
      <Branch className="maple-side maple-side-right" />
      <Branch className="maple-side maple-side-left" />
    </div>
  );
}
