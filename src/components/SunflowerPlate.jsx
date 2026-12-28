// The flower printed on the seed packet. Two rings of petals, a seed head,
// and a stem that runs off the bottom of the window.
const ring = (count, offset) =>
  Array.from({ length: count }, (_, i) => offset + (360 / count) * i);

// Seeds sit on a spiral, the way they do on a real sunflower head.
const SEEDS = Array.from({ length: 46 }, (_, i) => {
  const angle = i * 2.39996;
  const radius = 2.75 * Math.sqrt(i);
  return { x: radius * Math.cos(angle), y: radius * Math.sin(angle) };
});

export default function SunflowerPlate() {
  return (
    <svg className="packet-flower" viewBox="0 0 200 210" aria-hidden="true">
      <path d="M101 92C106 130 96 168 102 216" fill="none" stroke="var(--plate-stem)" strokeWidth="6" />
      <path d="M100 176C74 176 46 160 34 128C66 124 94 142 100 176Z" fill="var(--plate-leaf)" />
      <path d="M100 176C82 156 62 140 34 128" fill="none" stroke="var(--plate-stem)" strokeWidth="1.5" />
      <path d="M100 198C122 194 156 182 168 146C134 146 106 164 100 198Z" fill="var(--plate-stem)" />
      <path d="M100 198C122 176 142 160 168 146" fill="none" stroke="var(--plate-leaf)" strokeWidth="1.5" />
      <g transform="translate(100 82)">
        {ring(17, 10).map((a, i) => (
          <path
            key={a}
            d="M0 -20C-11 -36 -9 -54 1 -66C10 -54 11 -36 0 -20Z"
            transform={`rotate(${a}) scale(${i % 3 ? 1 : 0.93})`}
            fill="var(--plate-petal-back)"
          />
        ))}
        {ring(15, 0).map((a, i) => (
          <g key={a} transform={`rotate(${a}) scale(${i % 4 ? 0.88 : 0.95})`}>
            <path d="M0 -18C-11 -34 -10 -50 -1 -62C10 -50 10 -34 0 -18Z" fill="var(--plate-petal)" />
            <path d="M0 -26V-46" stroke="var(--plate-petal-back)" strokeWidth="1.5" />
          </g>
        ))}
        <circle r="24" fill="var(--plate-seed)" />
        {SEEDS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r="1.1" fill="var(--plate-petal-back)" opacity="0.75" />
        ))}
      </g>
    </svg>
  );
}
