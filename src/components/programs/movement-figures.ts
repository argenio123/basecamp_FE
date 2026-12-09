// Side-view pictograms for the station movement guides (MovementGuide.tsx). One figure per guide step, drawn from a
// pose (segment angles from the hips) by forward kinematics, so every limb keeps its length in every pose. Pure data:
// the React component and the contact-sheet script both turn the primitives into SVG.
//
// Angles are in degrees, SVG style: 0 = forward (the figure faces right), 90 = down, -90 = up, 180 = back.
// viewBox 0 0 200 200; the floor is at y = 176.

export type Pt = readonly [number, number];
export type Prim =
  | { kind: "line"; a: Pt; b: Pt; w: number; tone: Tone; dash?: boolean }
  | { kind: "circle"; c: Pt; r: number; tone: Tone; fill?: boolean; w?: number }
  | { kind: "rect"; x: number; y: number; width: number; height: number; tone: Tone; rx?: number }
  | { kind: "path"; d: string; w: number; tone: Tone; fill?: boolean; dash?: boolean }
  | { kind: "arrow"; d: string; head: Pt; angle: number };
/** near = the limbs facing the viewer; far = the other side, drawn lighter; kit = equipment; floor; accent = signal. */
export type Tone = "near" | "far" | "kit" | "kitLight" | "floor" | "accent";

export const FLOOR = 176;
const L = { torso: 44, head: 9, neck: 13, upper: 25, fore: 24, thigh: 37, shin: 36, foot: 11 };
const W = { torso: 15, upper: 9, fore: 8, thigh: 12, shin: 10, foot: 7 };

type Leg = readonly [thigh: number, shin: number, foot?: number];
type Arm = readonly [upper: number, fore: number];
export type Pose = {
  /** Hip position. With `ground` (default) the figure is moved down or up so its lowest point rests on the floor. */
  hip: Pt;
  torso: number;
  /** Head tilt relative to the torso line. */
  head?: number;
  legN: Leg; legF: Leg; armN: Arm; armF: Arm;
  ground?: boolean;
  /** Instead of resting on the floor, move the figure so this joint sits at this point (a foot on the rower's plate). */
  anchor?: { joint: keyof Joints; at: Pt };
};

const rad = (d: number) => (d * Math.PI) / 180;
const step = (p: Pt, deg: number, len: number): Pt => [p[0] + Math.cos(rad(deg)) * len, p[1] + Math.sin(rad(deg)) * len];

export type Joints = {
  hip: Pt; shoulder: Pt; head: Pt;
  kneeN: Pt; ankleN: Pt; toeN: Pt; kneeF: Pt; ankleF: Pt; toeF: Pt;
  elbowN: Pt; wristN: Pt; elbowF: Pt; wristF: Pt;
};

export function joints(p: Pose): Joints {
  const build = (hip: Pt) => {
    const shoulder = step(hip, p.torso, L.torso);
    const head = step(shoulder, p.torso + (p.head ?? 0), L.neck);
    const leg = ([t, s, f = 0]: Leg) => { const k = step(hip, t, L.thigh); const a = step(k, s, L.shin); return [k, a, step(a, f, L.foot)] as const; };
    const arm = ([u, f]: Arm) => { const e = step(shoulder, u, L.upper); return [e, step(e, f, L.fore)] as const; };
    const [kneeN, ankleN, toeN] = leg(p.legN);
    const [kneeF, ankleF, toeF] = leg(p.legF);
    const [elbowN, wristN] = arm(p.armN);
    const [elbowF, wristF] = arm(p.armF);
    return { hip, shoulder, head, kneeN, ankleN, toeN, kneeF, ankleF, toeF, elbowN, wristN, elbowF, wristF };
  };
  const j = build(p.hip);
  if (p.anchor) { const at = j[p.anchor.joint]; return build([p.hip[0] + p.anchor.at[0] - at[0], p.hip[1] + p.anchor.at[1] - at[1]]); }
  if (p.ground === false) return j;
  // Rest the lowest point (feet, knees, hands, chest) on the floor; limb half-widths keep the stroke edge on the line.
  const lows = [j.ankleN[1] + 4, j.toeN[1] + 4, j.ankleF[1] + 4, j.toeF[1] + 4, j.kneeN[1] + 6, j.kneeF[1] + 6, j.wristN[1] + 4, j.wristF[1] + 4, j.hip[1] + 8, j.shoulder[1] + 8];
  const shift = FLOOR - Math.max(...lows);
  return build([p.hip[0], p.hip[1] + shift]);
}

/** The figure itself: far limbs first, then torso and head, then near limbs. */
export function body(j: Joints): Prim[] {
  const seg = (a: Pt, b: Pt, w: number, tone: Tone): Prim => ({ kind: "line", a, b, w, tone });
  return [
    seg(j.hip, j.kneeF, W.thigh, "far"), seg(j.kneeF, j.ankleF, W.shin, "far"), seg(j.ankleF, j.toeF, W.foot, "far"),
    seg(j.shoulder, j.elbowF, W.upper, "far"), seg(j.elbowF, j.wristF, W.fore, "far"),
    seg(j.hip, j.shoulder, W.torso, "near"),
    { kind: "circle", c: j.head, r: L.head, tone: "near", fill: true },
    seg(j.hip, j.kneeN, W.thigh, "near"), seg(j.kneeN, j.ankleN, W.shin, "near"), seg(j.ankleN, j.toeN, W.foot, "near"),
    seg(j.shoulder, j.elbowN, W.upper, "near"), seg(j.elbowN, j.wristN, W.fore, "near"),
  ];
}

/** A motion arrow along a quadratic curve from `a` to `b` bending through `c`. */
export function arrow(a: Pt, c: Pt, b: Pt): Prim {
  const angle = (Math.atan2(b[1] - c[1], b[0] - c[0]) * 180) / Math.PI;
  return { kind: "arrow", d: `M${a[0]} ${a[1]} Q${c[0]} ${c[1]} ${b[0]} ${b[1]}`, head: b, angle };
}

const floorLine: Prim = { kind: "line", a: [6, FLOOR + 1], b: [194, FLOOR + 1], w: 2, tone: "floor" };
const r = (n: number) => Math.round(n * 10) / 10;
const pt = (p: Pt) => `${r(p[0])} ${r(p[1])}`;

/* ---------- Equipment ---------- */
function skiErg(j: Joints): Prim[] {
  const top: Pt = [164, 26];
  return [
    { kind: "rect", x: 158, y: 22, width: 14, height: FLOOR - 22, tone: "kit", rx: 3 },
    { kind: "rect", x: 150, y: FLOOR - 6, width: 34, height: 6, tone: "kit", rx: 2 },
    { kind: "rect", x: 154, y: 34, width: 22, height: 26, tone: "kitLight", rx: 4 },
    { kind: "line", a: top, b: j.wristF, w: 2, tone: "kit" },
    { kind: "line", a: top, b: j.wristN, w: 2, tone: "kit" },
    { kind: "circle", c: j.wristN, r: 5, tone: "accent", fill: true },
  ];
}
function sled(j: Joints, kind: "push" | "pull"): Prim[] {
  const base = kind === "push" ? j.wristN[0] + 2 : 150;
  const out: Prim[] = [
    { kind: "rect", x: base - 4, y: FLOOR - 9, width: 50, height: 9, tone: "kit", rx: 2 },
    { kind: "rect", x: base + 10, y: FLOOR - 25, width: 24, height: 16, tone: "kitLight", rx: 2 },
    { kind: "rect", x: base + 13, y: FLOOR - 37, width: 18, height: 12, tone: "kitLight", rx: 2 },
  ];
  if (kind === "push") {
    out.push({ kind: "line", a: [base, FLOOR - 8], b: [base, j.wristN[1] - 12], w: 5, tone: "kit" });
    out.push({ kind: "circle", c: j.wristN, r: 5, tone: "accent", fill: true });
  } else {
    // Rope: from the sled's front to the hands, then the pulled rope piled behind the athlete.
    const lead: Pt = [base - 4, FLOOR - 6];
    out.push({ kind: "line", a: lead, b: j.wristN, w: 3, tone: "accent" });
    out.push({ kind: "line", a: j.wristN, b: j.wristF, w: 3, tone: "accent" });
    const pile = Math.min(j.ankleN[0], j.ankleF[0]) - 14;
    out.push({ kind: "path", d: `M${pt(j.wristF)} Q${r(j.wristF[0] - 10)} ${r(FLOOR - 20)} ${r(pile)} ${FLOOR - 3} q-7 -9 -14 0 t-14 0 t-12 0`, w: 3, tone: "accent" });
  }
  return out;
}
function rower(j: Joints): Prim[] {
  const fly: Pt = [160, 142];
  return [
    { kind: "rect", x: 8, y: 160, width: 160, height: 6, tone: "kit", rx: 3 },
    { kind: "rect", x: 14, y: 166, width: 8, height: FLOOR - 166, tone: "kit" },
    { kind: "rect", x: 154, y: 160, width: 10, height: FLOOR - 160, tone: "kit" },
    { kind: "rect", x: r(j.hip[0] - 13), y: 150, width: 26, height: 8, tone: "kitLight", rx: 2 },
    { kind: "circle", c: fly, r: 17, tone: "kit", fill: true },
    { kind: "line", a: [124, 158], b: [134, 128], w: 5, tone: "kitLight" },
    { kind: "line", a: fly, b: j.wristN, w: 2, tone: "kit" },
    { kind: "line", a: [j.wristN[0], j.wristN[1] - 6], b: [j.wristN[0], j.wristN[1] + 6], w: 5, tone: "accent" },
  ];
}
function handles(j: Joints, onFloor: boolean): Prim[] {
  const bell = (w: Pt): Prim[] => {
    const y = onFloor ? FLOOR - 16 : w[1] + 2;
    return [
      { kind: "rect", x: r(w[0] - 9), y: r(y), width: 18, height: 16, tone: "kit", rx: 5 },
      { kind: "line", a: [w[0], y], b: w, w: 3, tone: "kit" },
    ];
  };
  return [...bell(j.wristF), ...bell(j.wristN)];
}
function sandbag(j: Joints): Prim[] {
  const c: Pt = [j.shoulder[0] - 11, j.shoulder[1] - 7];
  return [{ kind: "path", d: `M${r(c[0] - 17)} ${r(c[1])} a17 13 0 1 0 34 0 a17 13 0 1 0 -34 0`, w: 2, tone: "kit", fill: true }];
}
function wall(): Prim[] {
  return [
    { kind: "rect", x: 186, y: 8, width: 8, height: FLOOR - 8, tone: "kitLight" },
    { kind: "rect", x: 178, y: 26, width: 16, height: 5, tone: "accent" },
  ];
}
const ball = (c: Pt): Prim => ({ kind: "circle", c, r: 11, tone: "accent", fill: true });

/* ---------- The eight stations, four steps each ---------- */
type Frame = { pose: Pose; kit: (j: Joints) => Prim[] };
const F = (pose: Pose, kit: (j: Joints) => Prim[] = () => []): Frame => ({ pose, kit });

export const MOVEMENT_FRAMES: Record<string, readonly Frame[]> = {
  "skierg-conditioning": [
    F({ hip: [96, 120], torso: -86, legN: [90, 90], legF: [93, 92], armN: [-60, -62], armF: [-64, -66] }, skiErg),
    F({ hip: [90, 120], torso: -50, legN: [78, 104], legF: [82, 106], armN: [24, 64], armF: [28, 68] }, (j) => [...skiErg(j), arrow([j.wristN[0] + 14, j.wristN[1] - 30], [j.wristN[0] + 18, j.wristN[1] - 8], [j.wristN[0] + 8, j.wristN[1] + 12])]),
    F({ hip: [84, 120], torso: -34, legN: [58, 112], legF: [62, 114], armN: [102, 100], armF: [98, 96] }, skiErg),
    F({ hip: [94, 120], torso: -76, legN: [84, 96], legF: [88, 98], armN: [-18, -34], armF: [-22, -38] }, (j) => [...skiErg(j), arrow([j.wristN[0] + 4, j.wristN[1] + 22], [j.wristN[0] + 14, j.wristN[1] + 6], [j.wristN[0] + 10, j.wristN[1] - 14])]),
  ],
  "sled-push": [
    F({ hip: [48, 120], torso: -26, legN: [52, 112], legF: [118, 138, 20], armN: [-4, -6], armF: [0, -2] }, (j) => sled(j, "push")),
    F({ hip: [48, 120], torso: -22, legN: [118, 138, 20], legF: [50, 110], armN: [-2, -4], armF: [2, 0] }, (j) => [...sled(j, "push"), { kind: "line", a: j.head, b: j.ankleN, w: 2, tone: "accent", dash: true }]),
    F({ hip: [50, 120], torso: -24, legN: [36, 106], legF: [104, 130, 14], armN: [6, -10], armF: [10, -6] }, (j) => [...sled(j, "push"), arrow([j.kneeN[0] - 6, j.kneeN[1] - 18], [j.kneeN[0] + 6, j.kneeN[1] - 24], [j.kneeN[0] + 16, j.kneeN[1] - 14])]),
    F({ hip: [52, 120], torso: -24, legN: [104, 132, 16], legF: [44, 108], armN: [-6, -6], armF: [-2, -2] }, (j) => [...sled(j, "push"), arrow([30, 52], [76, 40], [122, 52])]),
  ],
  "sled-pull": [
    F({ hip: [74, 120], torso: -58, legN: [64, 108], legF: [112, 98], armN: [14, -6], armF: [22, 2] }, (j) => sled(j, "pull")),
    F({ hip: [74, 120], torso: -54, legN: [64, 108], legF: [112, 98], armN: [-6, -8], armF: [104, 40] }, (j) => [...sled(j, "pull"), arrow([j.wristN[0] - 18, j.wristN[1] - 18], [j.wristN[0] - 4, j.wristN[1] - 22], [j.wristN[0] + 6, j.wristN[1] - 12])]),
    F({ hip: [74, 120], torso: -56, legN: [64, 108], legF: [112, 98], armN: [112, 24], armF: [-4, -6] }, (j) => [...sled(j, "pull"), arrow([j.wristN[0] + 26, j.wristN[1] - 14], [j.wristN[0] + 12, j.wristN[1] - 22], [j.wristN[0] + 2, j.wristN[1] - 10])]),
    F({ hip: [80, 120], torso: -62, legN: [96, 102], legF: [70, 112], armN: [20, -4], armF: [28, 4] }, (j) => [...sled(j, "pull"), arrow([j.hip[0] - 10, 40], [j.hip[0] - 30, 32], [j.hip[0] - 50, 40])]),
  ],
  "burpee-broad-jumps": [
    F({ hip: [82, 140], torso: -2, head: 4, legN: [180, 180, 62], legF: [181, 181, 64], armN: [218, 92], armF: [214, 90] }, (j) => [floorLine, arrow([j.shoulder[0] + 4, j.shoulder[1] - 34], [j.shoulder[0] + 10, j.shoulder[1] - 22], [j.shoulder[0] + 4, j.shoulder[1] - 12])]),
    F({ hip: [80, 120], torso: -12, head: -30, legN: [12, 104], legF: [16, 106], armN: [80, 96], armF: [84, 98] }, (j) => [floorLine, arrow([j.ankleN[0] - 44, j.ankleN[1] - 12], [j.ankleN[0] - 26, j.ankleN[1] - 22], [j.ankleN[0] - 10, j.ankleN[1] - 14])]),
    F({ hip: [96, 96], torso: -58, legN: [124, 146, 40], legF: [134, 150, 44], armN: [-36, -46], armF: [-30, -40], ground: false }, () => [floorLine, arrow([34, 160], [96, 142], [160, 160])]),
    F({ hip: [104, 120], torso: -44, legN: [22, 106], legF: [26, 108], armN: [16, 6], armF: [22, 12] }, () => [floorLine, { kind: "line", a: [24, FLOOR - 4], b: [64, FLOOR - 4], w: 3, tone: "accent", dash: true }]),
  ],
  rowing: [
    F({ hip: [0, 0], torso: -62, legN: [-50, 60, -60], legF: [-47, 62, -60], armN: [4, 0], armF: [8, 4], anchor: { joint: "ankleN", at: [132, 152] } }, rower),
    F({ hip: [0, 0], torso: -64, legN: [-25, 35, -60], legF: [-22, 37, -60], armN: [6, 2], armF: [10, 6], anchor: { joint: "ankleN", at: [132, 152] } }, (j) => [...rower(j), arrow([j.hip[0] + 4, 118], [j.hip[0] - 10, 112], [j.hip[0] - 26, 118])]),
    F({ hip: [0, 0], torso: -106, legN: [-3, 5, -60], legF: [-1, 7, -60], armN: [122, -14], armF: [118, -18], anchor: { joint: "ankleN", at: [132, 152] } }, rower),
    F({ hip: [0, 0], torso: -72, legN: [-12, 22, -60], legF: [-10, 24, -60], armN: [12, 6], armF: [16, 10], anchor: { joint: "ankleN", at: [132, 152] } }, (j) => [...rower(j), arrow([j.hip[0] - 26, 118], [j.hip[0] - 10, 112], [j.hip[0] + 4, 118])]),
  ],
  "farmers-carry": [
    F({ hip: [96, 120], torso: -42, legN: [44, 112], legF: [48, 114], armN: [92, 92], armF: [96, 96] }, (j) => handles(j, true)),
    F({ hip: [96, 120], torso: -90, legN: [90, 90], legF: [92, 92], armN: [92, 90], armF: [96, 94] }, (j) => [...handles(j, false), { kind: "line", a: [j.head[0], j.head[1] - 18], b: [j.head[0], FLOOR - 4], w: 2, tone: "accent", dash: true }]),
    F({ hip: [96, 120], torso: -88, legN: [70, 96], legF: [108, 112, 10], armN: [90, 88], armF: [94, 92] }, (j) => [...handles(j, false), arrow([40, 60], [70, 52], [100, 60])]),
    F({ hip: [96, 120], torso: -46, legN: [48, 110], legF: [52, 112], armN: [92, 92], armF: [96, 96] }, (j) => [...handles(j, true), arrow([j.wristN[0] + 18, j.wristN[1] - 30], [j.wristN[0] + 22, j.wristN[1] - 14], [j.wristN[0] + 16, j.wristN[1] + 4])]),
  ],
  "sandbag-lunges": [
    F({ hip: [96, 120], torso: -90, legN: [90, 90], legF: [92, 92], armN: [-130, 30], armF: [-136, 24] }, sandbag),
    F({ hip: [92, 120], torso: -90, legN: [64, 92], legF: [116, 104, 20], armN: [-130, 30], armF: [-136, 24] }, (j) => [...sandbag(j), arrow([j.ankleN[0] - 30, FLOOR - 40], [j.ankleN[0] - 8, FLOOR - 48], [j.ankleN[0] + 8, FLOOR - 30])]),
    F({ hip: [92, 120], torso: -90, legN: [4, 90], legF: [100, 178, 60], armN: [-130, 30], armF: [-136, 24] }, (j) => [...sandbag(j), arrow([j.kneeF[0] - 22, j.kneeF[1] - 40], [j.kneeF[0] - 26, j.kneeF[1] - 22], [j.kneeF[0] - 16, j.kneeF[1] - 6])]),
    F({ hip: [92, 120], torso: -90, legN: [40, 98], legF: [112, 150, 40], armN: [-130, 30], armF: [-136, 24] }, (j) => [...sandbag(j), arrow([j.hip[0] + 30, j.hip[1] + 24], [j.hip[0] + 36, j.hip[1] + 2], [j.hip[0] + 30, j.hip[1] - 20])]),
  ],
  "wall-balls": [
    F({ hip: [104, 120], torso: -88, legN: [92, 90], legF: [88, 88], armN: [62, -112], armF: [66, -108] }, (j) => [...wall(), ball([j.wristN[0] + 7, j.wristN[1] + 2])]),
    F({ hip: [100, 120], torso: -58, legN: [6, 102], legF: [10, 104], armN: [44, -76], armF: [48, -72] }, (j) => [...wall(), ball([j.wristN[0] + 7, j.wristN[1] + 2])]),
    F({ hip: [106, 120], torso: -86, legN: [88, 84, 40], legF: [92, 86, 40], armN: [-52, -56], armF: [-48, -52] }, (j) => [...wall(), ball([170, 40]), arrow([j.wristN[0] + 8, j.wristN[1] - 2], [146, 22], [158, 36])]),
    F({ hip: [104, 120], torso: -76, legN: [52, 108], legF: [56, 110], armN: [-40, -62], armF: [-36, -58] }, (j) => [...wall(), ball([j.wristN[0] + 6, j.wristN[1] - 8]), arrow([j.hip[0] - 26, j.hip[1] - 20], [j.hip[0] - 30, j.hip[1]], [j.hip[0] - 24, j.hip[1] + 18])]),
  ],
};

/** All primitives for one guide step, floor first, then equipment behind the figure, then the figure. */
export function frame(slug: string, index: number): Prim[] | null {
  const f = MOVEMENT_FRAMES[slug]?.[index];
  if (!f) return null;
  const j = joints(f.pose);
  const kit = f.kit(j);
  // Arrows and accents go on top of the figure; equipment goes behind it.
  const front = kit.filter((p) => p.kind === "arrow" || (p.kind === "line" && p.dash));
  const back = kit.filter((p) => !front.includes(p) && p !== floorLine);
  return [floorLine, ...back, ...body(j), ...front];
}

export const TONE_COLOR: Record<Tone, string> = {
  near: "#151713", far: "#7d8275", kit: "#31352d", kitLight: "#b9b5aa", floor: "#151713", accent: "#9bc21c",
};
