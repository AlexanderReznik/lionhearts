const MIN_DISTANCE = 50;
/** Horizontal travel must beat vertical by this factor, so a scroll that drifts sideways isn't a swipe. */
const DOMINANCE = 1.5;

/** Slide step for a touch gesture of (dx, dy) px: 1 = next, -1 = previous, 0 = not a swipe. */
export function swipeStep(dx: number, dy: number): -1 | 0 | 1 {
  if (Math.abs(dx) < MIN_DISTANCE) return 0;
  if (Math.abs(dx) < Math.abs(dy) * DOMINANCE) return 0;
  return dx < 0 ? 1 : -1;
}
