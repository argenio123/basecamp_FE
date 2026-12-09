// Where the home class strip (ProgramCoverflow) settles when a drag is released (9 Dec 2026). It never rests part-way
// across a card: it moves on to the next card in the direction of the drag, a fast flick carries it a card or more
// further, and it stops at the first or last card. Pure, so it is tested without a browser (tests/coverflow.test.ts).

/** Below this many pixels a drag counts as a wobble and the strip settles back on the same card. */
export const MIN_DRAG_PX = 24;
/** How long a release keeps travelling at the speed it was let go at, in milliseconds. */
export const FLICK_MS = 400;
/** The most cards one release can travel. */
export const MAX_CARDS_PER_RELEASE = 3;

/** How far apart two neighbouring cards sit (globals.css: 45vw up to 610px, 76vw at 760px and below). */
export function coverflowCardStep(viewportWidth: number, isPhone: boolean): number {
  return isPhone ? viewportWidth * 0.76 : Math.min(viewportWidth * 0.45, 610);
}

/** Release speed in px/ms from the pointer samples of the last 100 ms before `releaseAt` (0 after a pause). */
export function releaseVelocity(samples: readonly { x: number; t: number }[], releaseAt: number): number {
  const recent = samples.filter((s) => releaseAt - s.t <= 100);
  if (recent.length < 2) return 0;
  const first = recent[0];
  const last = recent[recent.length - 1];
  const dt = last.t - first.t;
  return dt > 0 ? (last.x - first.x) / dt : 0;
}

/**
 * The card index to settle on. `delta` is how far the pointer moved (negative = dragged left, which moves forward),
 * `velocity` its speed at release in px/ms, `step` the distance between two cards.
 */
export function settleIndex({ current, count, delta, velocity, step }: { current: number; count: number; delta: number; velocity: number; step: number }): number {
  const projected = delta + velocity * FLICK_MS;
  if (Math.abs(delta) < MIN_DRAG_PX && Math.abs(projected) < MIN_DRAG_PX) return current;
  const direction = Math.sign(delta) || Math.sign(projected);
  const cards = Math.min(MAX_CARDS_PER_RELEASE, Math.max(1, Math.round(Math.abs(projected) / step)));
  return Math.min(count - 1, Math.max(0, current - direction * cards));
}
