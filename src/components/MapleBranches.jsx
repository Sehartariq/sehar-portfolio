import MapleLeaf from "./MapleLeaf";
import { growBranch } from "../data/branches";
import "./MapleBranches.css";

// Rises from behind the left side of the hero card. (0, 0) is the card's corner.
const LONG = {
  viewBox: "-300 -200 520 640",
  ...growBranch({
    seed: 21,
    limb: [[110, 420], [10, 352], [-62, 262], [-92, 160], [-84, 62], [-40, -34], [36, -104], [130, -150]],
    width: 15,
    twigs: 11,
    reach: 150,
    leafiness: 0.2,
    leafSize: 0.44,
    greenLeaves: 3,
  }),
};

// The same idea for small screens, rising from the top edge of the card.
const LONG_SMALL = {
  viewBox: "0 -130 260 160",
  ...growBranch({
    seed: 8,
    limb: [[14, 30], [44, -16], [92, -44], [146, -56], [204, -84]],
    width: 8,
    twigs: 8,
    reach: 62,
    leafiness: 0.2,
    leafSize: 0.27,
    greenLeaves: 1,
  }),
};

// Grows in from the right edge of the page.
const SHORT = {
  viewBox: "0 0 240 260",
  ...growBranch({
    seed: 5,
    limb: [[250, 26], [204, 52], [164, 62], [122, 90], [96, 132]],
    width: 9,
    twigs: 7,
    reach: 90,
    leafiness: 0.22,
    leafSize: 0.44,
    greenLeaves: 1,
  }),
};

function Branch({ className, shape }) {
  return (
    <svg className={`maple-branch ${className}`} viewBox={shape.viewBox} aria-hidden="true">
      <path d={shape.wood} fill="var(--bark)" />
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

// Sits inside the hero, behind the card.
export function CardBranch() {
  return (
    <>
      <Branch className="maple-card" shape={LONG} />
      <Branch className="maple-card-small" shape={LONG_SMALL} />
    </>
  );
}

// Behind the page in day mode. The side ones only show where the margins are
// wide enough to hold them.
export default function MapleBranches() {
  return (
    <div className="maple-layer" aria-hidden="true">
      <Branch className="maple-top-right" shape={SHORT} />
      <Branch className="maple-side maple-side-right" shape={SHORT} />
      <Branch className="maple-side maple-side-left" shape={SHORT} />
    </div>
  );
}
