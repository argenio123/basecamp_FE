// The home class strip settles on a card, never part-way across one (src/components/coverflow-settle.ts).
import { describe, expect, it } from "vitest";
import { coverflowCardStep, releaseVelocity, settleIndex } from "@/components/coverflow-settle";

const step = coverflowCardStep(1440, false); // 610 px between cards on a 1440 px screen
const at = (current: number, delta: number, velocity = 0) => settleIndex({ current, count: 8, delta, velocity, step });

describe("class strip: where a released drag settles", () => {
  it("uses the card spacing from the stylesheet", () => {
    expect(step).toBe(610);
    expect(coverflowCardStep(1000, false)).toBe(450);
    expect(coverflowCardStep(390, true)).toBeCloseTo(296.4);
  });

  it("a slow drag left moves forward one card, and again", () => {
    expect(at(2, -120, -0.2)).toBe(3);
    expect(at(3, -120, -0.2)).toBe(4);
  });

  it("a slow drag right moves back one card", () => {
    expect(at(4, 120, 0.2)).toBe(3);
  });

  it("a quick flick carries it further", () => {
    expect(at(2, -300, -2)).toBe(4);
  });

  it("a long slow drag goes as many cards as it covered, at most three", () => {
    expect(at(1, -1250, 0)).toBe(3);
    expect(at(0, -5000, -5)).toBe(3);
  });

  it("settles on the first or last card at either end", () => {
    expect(at(0, 300, 1)).toBe(0);
    expect(at(7, -300, -1)).toBe(7);
    expect(at(6, -900, -3)).toBe(7);
  });

  it("a wobble of a few pixels settles back on the same card", () => {
    expect(at(3, -10, -0.01)).toBe(3);
  });

  it("measures release speed from the last 100 ms only", () => {
    const moves = [{ x: 0, t: 0 }, { x: -50, t: 950 }, { x: -150, t: 1000 }];
    expect(releaseVelocity(moves, 1000)).toBe(-2);
    expect(releaseVelocity(moves, 1400)).toBe(0); // held still before letting go
  });
});
