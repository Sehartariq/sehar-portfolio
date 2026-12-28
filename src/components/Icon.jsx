import { icons } from "../data/icons";

// A hand-drawn icon from data/icons.js. It is decoration, so screen readers skip it.
export default function Icon({ name, size = 24, className = "" }) {
  const shapes = icons[name];
  if (!shapes) return null;

  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="-1 -1 51 50"
      fill="none"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes.map(([d, color], i) => (
        <g key={i}>
          {color && color !== "line-red" && (
            <path d={d} fill={`var(--icon-${color})`} transform="translate(1.4 1.1)" />
          )}
          <path d={d} stroke={color === "line-red" ? "var(--icon-red)" : "var(--icon-ink)"} />
        </g>
      ))}
    </svg>
  );
}
