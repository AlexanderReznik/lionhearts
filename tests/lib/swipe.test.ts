import { describe, it, expect } from 'vitest';
import { swipeStep } from '../../src/lib/swipe';

describe('swipeStep', () => {
  it('advances on a leftward swipe', () => {
    expect(swipeStep(-80, 5)).toBe(1);
  });

  it('goes back on a rightward swipe', () => {
    expect(swipeStep(80, -5)).toBe(-1);
  });

  it('ignores movements shorter than the threshold', () => {
    expect(swipeStep(-30, 0)).toBe(0);
    expect(swipeStep(30, 0)).toBe(0);
  });

  it('ignores mostly-vertical movements so page scrolling never flips slides', () => {
    expect(swipeStep(-60, 200)).toBe(0);
    expect(swipeStep(80, -70)).toBe(0);
  });

  it('accepts a slightly diagonal horizontal swipe', () => {
    expect(swipeStep(-120, 40)).toBe(1);
  });
});
