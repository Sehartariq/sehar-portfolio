import MapleLeaf from "./MapleLeaf";
import "./FallingLeaves.css";

const COLORS = ["rust", "amber", "copper", "russet"];

// Negative delays start each leaf partway down, so the page never opens empty.
const LEAVES = Array.from({ length: 14 }, (_, i) => {
  const duration = 20 + ((i * 5) % 13);
  return {
    id: i,
    color: COLORS[i % COLORS.length],
    left: (i * 61.8 + 4) % 97,
    size: 18 + ((i * 7) % 15),
    duration,
    delay: -((i * 0.37) % 1) * duration,
    sway: 4 + (i % 4),
  };
});

export default function FallingLeaves() {
  return (
    <div className="leaves-layer" aria-hidden="true">
      {LEAVES.map((l) => (
        <span
          key={l.id}
          className="leaf"
          style={{
            left: `${l.left}%`,
            width: l.size,
            color: `var(--leaf-${l.color})`,
            animationDuration: `${l.duration}s`,
            animationDelay: `${l.delay}s`,
          }}
        >
          <svg viewBox="-66 -4 132 150" style={{ animationDuration: `${l.sway}s` }}>
            <MapleLeaf />
          </svg>
        </span>
      ))}
    </div>
  );
}
