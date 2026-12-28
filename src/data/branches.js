// Grows the bare autumn branches. Each one starts from a few points for the
// main limb, then side twigs and tiny stems sprout from it at uneven spots.
// The seed keeps the same branch on every visit. Change it to grow a new one.

function seeded(seed) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Smooth curve through the given points.
function curve(points, steps) {
  const out = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const at = (k) =>
        0.5 *
        (2 * p1[k] +
          (p2[k] - p0[k]) * t +
          (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t +
          (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t);
      out.push([at(0), at(1)]);
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

const heading = (line, i) => {
  const a = line[Math.max(0, i - 1)];
  const b = line[Math.min(line.length - 1, i + 1)];
  return Math.atan2(b[1] - a[1], b[0] - a[0]);
};

// Turns a line into a closed shape that thins out towards the tip.
function taper(line, from, to, random) {
  const left = [];
  const right = [];
  line.forEach(([x, y], i) => {
    const t = i / (line.length - 1);
    const half = ((from + (to - from) * t ** 0.8) / 2) * (0.88 + random() * 0.24);
    const a = heading(line, i) + Math.PI / 2;
    left.push([x + Math.cos(a) * half, y + Math.sin(a) * half]);
    right.unshift([x - Math.cos(a) * half, y - Math.sin(a) * half]);
  });
  return `M${[...left, ...right].map((p) => p.map((n) => n.toFixed(1)).join(" ")).join("L")}Z`;
}

const COLOURS = ["rust", "copper", "amber", "russet", "copper", "amber", "rust", "green"];

export function growBranch({ seed, limb, width, twigs, reach, leafiness, leafSize, extraLeaves }) {
  const random = seeded(seed);
  const between = (a, b) => a + (b - a) * random();
  const wood = [];
  const leaves = [];
  const tips = [];

  // Leaves keep their distance, so the branch still looks half bare.
  const hangLeaf = ([x, y]) => {
    if (leaves.some((l) => Math.hypot(l.x - x, l.y - y) < leafSize * 100)) return;
    leaves.push({
      x: +x.toFixed(1),
      y: +y.toFixed(1),
      r: Math.round(between(-38, 38)),
      s: +(leafSize * between(0.75, 1.2)).toFixed(2),
      c: COLOURS[leaves.length % COLOURS.length],
    });
  };

  const sprout = (start, angle, length, thick, depth) => {
    const line = [start];
    const steps = Math.max(4, Math.round(length / 7));
    // A twig leaves at an angle, then bends back up towards the light.
    const bend = between(-0.05, 0.05);
    let a = angle;
    for (let i = 0; i < steps; i++) {
      const [x, y] = line[line.length - 1];
      const up = Math.sin(-Math.PI / 2 - a) * 0.05;
      a += bend + up + between(-0.13, 0.13);
      line.push([x + (Math.cos(a) * length) / steps, y + (Math.sin(a) * length) / steps]);
    }
    wood.push(taper(line, thick, 0.7, random));

    if (depth > 0) {
      const count = Math.round(length / 22);
      let side = random() < 0.5 ? -1 : 1;
      for (let i = 0; i < count; i++) {
        const at = Math.floor(between(0.25, 0.95) * (line.length - 1));
        const tiny = random() < 0.55;
        sprout(
          line[at],
          heading(line, at) + side * between(0.5, 1.05),
          tiny ? between(5, 12) : length * between(0.25, 0.5),
          Math.max(1, thick * 0.55),
          tiny ? 0 : depth - 1,
        );
        side = random() < 0.75 ? -side : side;
      }
    }
    if (length > 14) {
      tips.push(line[line.length - 1]);
      if (random() < leafiness) hangLeaf(line[line.length - 1]);
    }
  };

  const main = curve(limb, 14);
  wood.push(taper(main, width, 1.2, random));

  let side = 1;
  for (let i = 0; i < twigs; i++) {
    const t = 0.14 + (0.84 * (i + between(0.1, 0.9))) / twigs;
    const at = Math.floor(t * (main.length - 1));
    sprout(
      main[at],
      heading(main, at) + side * between(0.45, 0.95),
      reach * between(0.4, 1) * (1.1 - t * 0.6),
      Math.max(1.4, width * (1 - t) * 0.5),
      2,
    );
    side = random() < 0.8 ? -side : side;
  }

  // Short broken stubs along the main limb.
  for (let i = 0; i < twigs; i++) {
    const at = Math.floor(between(0.1, 0.95) * (main.length - 1));
    const dir = random() < 0.5 ? -1 : 1;
    sprout(main[at], heading(main, at) + dir * between(0.7, 1.4), between(5, 13), 2, 0);
  }

  // A few more leaves, mostly small, on tips that are still bare. They use their
  // own random numbers, so changing them never changes the shape of the wood.
  const pick = seeded(seed + 1000);
  const bare = tips.map((tip) => ({ tip, order: pick() })).sort((a, b) => a.order - b.order);
  let added = 0;
  for (const { tip: [x, y] } of bare) {
    if (added === extraLeaves) break;
    const s = leafSize * (0.36 + pick() * 0.42);
    if (leaves.some((l) => Math.hypot(l.x - x, l.y - y) < (l.s + s) * 55)) continue;
    leaves.push({
      x: +x.toFixed(1),
      y: +y.toFixed(1),
      r: Math.round(pick() * 90 - 45),
      s: +s.toFixed(2),
      c: COLOURS[leaves.length % COLOURS.length],
    });
    added++;
  }

  return { wood: wood.join(""), leaves };
}
