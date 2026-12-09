import { frame, TONE_COLOR, type Prim } from "@/components/programs/movement-figures";

const r = (n: number) => Math.round(n * 10) / 10;

/** One step's pictogram (see movement-figures.ts). Decorative: the step title and cue beside it carry the meaning. */
export default function MovementFigure({ slug, index }: { slug: string; index: number }) {
  const prims = frame(slug, index);
  if (!prims) return null;
  return (
    <svg className="pr-move-figure" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      {prims.map((p, i) => <Shape key={i} p={p} />)}
    </svg>
  );
}

function Shape({ p }: { p: Prim }) {
  const color = TONE_COLOR[p.kind === "arrow" ? "accent" : p.tone];
  switch (p.kind) {
    case "line":
      return <line x1={r(p.a[0])} y1={r(p.a[1])} x2={r(p.b[0])} y2={r(p.b[1])} stroke={color} strokeWidth={p.w} strokeLinecap="round" strokeDasharray={p.dash ? "4 6" : undefined} />;
    case "circle":
      return <circle cx={r(p.c[0])} cy={r(p.c[1])} r={p.r} fill={p.fill ? color : "none"} stroke={p.w ? color : undefined} strokeWidth={p.w} />;
    case "rect":
      return <rect x={r(p.x)} y={r(p.y)} width={r(p.width)} height={r(p.height)} rx={p.rx} fill={color} />;
    case "path":
      return <path d={p.d} fill={p.fill ? color : "none"} stroke={color} strokeWidth={p.w} strokeLinecap="round" strokeDasharray={p.dash ? "4 6" : undefined} />;
    case "arrow":
      return (
        <g className="pr-move-arrow">
          <path d={p.d} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" />
          <path d="M0 0 L-9 -5 L-9 5 Z" fill={color} transform={`translate(${r(p.head[0])} ${r(p.head[1])}) rotate(${r(p.angle)})`} />
        </g>
      );
  }
}
