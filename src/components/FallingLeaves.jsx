import { useEffect, useRef } from "react";
import { LEAF_HALF, LEAF_VEINS } from "../data/leaf";
import "./FallingLeaves.css";

// [stem end, tip] colours, and how often each pair is picked.
const COLORS = [
  { pair: ["#7a4e33", "#b27a4b"], weight: 0.2, dry: true },
  { pair: ["#c9621f", "#ec9d45"], weight: 0.28 },
  { pair: ["#9e2f24", "#d8593a"], weight: 0.21 },
  { pair: ["#d2931f", "#f3cf66"], weight: 0.23 },
  { pair: ["#74893f", "#c9b24a"], weight: 0.08 },
];

const rand = (min, max) => min + Math.random() * (max - min);

function pickColor() {
  let roll = Math.random();
  return COLORS.find((c) => (roll -= c.weight) < 0) ?? COLORS[1];
}

function makeLeaf(width, height, anywhere) {
  const color = pickColor();
  const near = Math.random(); // 0 is far away, 1 is close
  const folded = color.dry || Math.random() < 0.3;
  const kind = Math.random();
  return {
    x: rand(-0.05, 1.05) * width,
    y: anywhere ? rand(-0.1, 1) * height : rand(-120, -40),
    near,
    scale: (0.2 + near * 0.27) * (Math.random() < 0.45 ? rand(0.45, 0.7) : 1),
    fall: 34 + near * 34,
    color,
    fold: folded ? rand(0.5, 1.15) : rand(0.08, 0.35),
    curl: folded ? rand(14, 30) : rand(2, 10),
    // Most leaves rock from side to side, some tumble, a few spin like a top.
    kind: kind < 0.58 ? "rock" : kind < 0.84 ? "tumble" : "spin",
    swing: rand(26, 70),
    pace: rand(1.1, 2.1),
    phase: rand(0, Math.PI * 2),
    turn: rand(0.9, 2.2) * (Math.random() < 0.5 ? -1 : 1),
    pitch: rand(-0.6, 0.6),
    roll: rand(-0.6, 0.6),
    spin: rand(0, Math.PI * 2),
  };
}

function move(leaf, dt, wind) {
  leaf.phase += leaf.pace * dt;
  const side = Math.cos(leaf.phase);

  if (leaf.kind === "rock") {
    // Fast through the middle of each swing, almost hanging at the ends.
    leaf.x += side * leaf.swing * dt * 1.6;
    leaf.y += leaf.fall * (0.45 + 0.95 * side * side) * dt;
    leaf.tilt = side * 0.75;
    leaf.pitchNow = leaf.pitch + Math.sin(leaf.phase) * 0.6;
    leaf.rollNow = leaf.roll + side * 0.7;
    leaf.spin += leaf.turn * 0.12 * dt;
  } else if (leaf.kind === "tumble") {
    leaf.x += side * leaf.swing * 0.5 * dt;
    leaf.y += leaf.fall * 1.25 * dt;
    leaf.pitch += leaf.turn * 1.5 * dt;
    leaf.tilt = side * 0.3;
    leaf.pitchNow = leaf.pitch;
    leaf.rollNow = leaf.roll + side * 0.4;
    leaf.spin += leaf.turn * 0.3 * dt;
  } else {
    leaf.x += side * leaf.swing * 0.35 * dt;
    leaf.y += leaf.fall * 0.85 * dt;
    leaf.tilt = 0;
    leaf.pitchNow = 0.85 + Math.sin(leaf.phase) * 0.15;
    leaf.rollNow = leaf.roll * 0.5;
    leaf.spin += leaf.turn * 1.7 * dt;
  }
  leaf.x += wind * (0.5 + leaf.near) * dt;
}

function draw(ctx, leaf) {
  const { scale, fold, curl } = leaf;
  const cp = Math.cos(leaf.pitchNow);
  const sp = Math.sin(leaf.pitchNow);
  const cr = Math.cos(leaf.rollNow);
  const sr = Math.sin(leaf.rollNow);
  const angle = leaf.spin + leaf.tilt;
  const ca = Math.cos(angle);
  const sa = Math.sin(angle);
  const cf = Math.cos(fold);
  const sf = Math.sin(fold);

  // Bend the flat leaf along its middle vein, turn it in space, flatten to the screen.
  const place = (px, py) => {
    const along = (py - 80) / 60;
    const x = px * cf;
    const z = Math.abs(px) * sf + curl * along * along;
    const y = (py - 80) * (1 - curl * 0.004 * Math.abs(along));
    const x1 = x * cr + z * sr;
    const z1 = z * cr - x * sr;
    const y1 = y * cp - z1 * sp;
    return [leaf.x + (x1 * ca - y1 * sa) * scale, leaf.y + (x1 * sa + y1 * ca) * scale];
  };

  const line = (points) => {
    points.forEach(([px, py], i) => {
      const [x, y] = place(px, py);
      if (i) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    });
  };

  const top = place(0, 38);
  const tip = place(0, 140);
  const paint = ctx.createLinearGradient(top[0], top[1], tip[0], tip[1]);
  paint.addColorStop(0, leaf.color.pair[0]);
  paint.addColorStop(1, leaf.color.pair[1]);

  ctx.globalAlpha = 0.62 + leaf.near * 0.33;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  // The half that is further away goes first, so a folded leaf overlaps itself.
  const sides = sr * cf > 0 ? [1, -1] : [-1, 1];
  for (const side of sides) {
    ctx.beginPath();
    line([[0, 38], ...LEAF_HALF.map(([x, y]) => [x * side, y]), [0, 140]]);
    ctx.closePath();
    ctx.fillStyle = paint;
    ctx.fill();
    // Each half catches the light at its own angle.
    const facing = Math.cos(leaf.rollNow - side * fold) * cp;
    ctx.fillStyle =
      facing > 0
        ? `rgba(255, 240, 200, ${Math.max(0, facing - 0.72) * 0.7})`
        : "rgba(74, 40, 22, 0.16)";
    ctx.fill();
    ctx.fillStyle = `rgba(74, 40, 22, ${(1 - Math.abs(facing)) * 0.34})`;
    ctx.fill();
  }

  ctx.beginPath();
  LEAF_VEINS.forEach(line);
  ctx.strokeStyle = "rgba(255, 244, 214, 0.42)";
  ctx.lineWidth = 1.7 * scale;
  ctx.stroke();

  ctx.beginPath();
  line([[0, 40], [2, 18], [6, 0]]);
  ctx.strokeStyle = leaf.color.pair[0];
  ctx.lineWidth = 3.4 * scale;
  ctx.stroke();
}

export default function FallingLeaves() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let width = 0;
    let height = 0;
    let leaves = [];
    let frame = 0;
    let last = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(Math.min(34, Math.max(11, width / 52)));
      while (leaves.length < count) leaves.push(makeLeaf(width, height, true));
      leaves.length = count;
      leaves.sort((a, b) => a.near - b.near);
    };

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = now / 1000;
      // A light breeze that changes direction, with a gust now and then.
      const gust = Math.max(0, Math.sin(t * 0.23) - 0.72) * 260;
      const wind = Math.sin(t * 0.31) * 12 + Math.sin(t * 0.13 + 2) * 10 + gust;

      ctx.clearRect(0, 0, width, height);
      leaves.forEach((leaf, i) => {
        move(leaf, dt, wind);
        if (leaf.y > height + 60) {
          leaf = makeLeaf(width, height, false);
          leaves[i] = leaf;
          move(leaf, 0, 0);
        }
        if (leaf.x > width + 70) leaf.x = -60;
        if (leaf.x < -70) leaf.x = width + 60;
        draw(ctx, leaf);
      });
      frame = requestAnimationFrame(tick);
    };

    // Night mode has fireflies instead, and reduced motion means no falling leaves.
    const update = () => {
      cancelAnimationFrame(frame);
      if (calm.matches || root.getAttribute("data-theme") === "dark") {
        ctx.clearRect(0, 0, width, height);
        return;
      }
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    resize();
    update();
    window.addEventListener("resize", resize);
    calm.addEventListener("change", update);
    const themeWatch = new MutationObserver(update);
    themeWatch.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      calm.removeEventListener("change", update);
      themeWatch.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="leaves-layer" aria-hidden="true" />;
}
