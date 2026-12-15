import { describe, expect, test } from '@jest/globals';

import { plateScale, showsSolar } from './plate';

const PAD_X = 14;
const machineWidth = (vw: number) => Math.min(428, 0.93 * (vw - 32));

/** Total row width with the name and solar panel at the given scale and the button at z. */
function rowWidth(s: number, z: number, solar: boolean) {
  return (solar ? 164 + 10 + 50 : 164) * s + (10 + 92) * z;
}

describe('name plate', () => {
  test.each([320, 340, 360, 375, 384, 393, 412, 430, 600])('fits inside the calculator on a %i wide screen', (vw) => {
    const w = machineWidth(vw);
    const solar = showsSolar(w, PAD_X);
    for (let z = 0.5; z <= 1.0001; z += 0.05) {
      const s = plateScale(w, PAD_X, z, solar);
      expect(rowWidth(s, z, solar)).toBeLessThanOrEqual(w - 2 * PAD_X * z + 0.01);
      expect(s).toBeGreaterThan(0.45);
    }
  });

  test('stays full size where there is room', () => {
    expect(plateScale(machineWidth(430), PAD_X, 1, true)).toBe(1);
    expect(plateScale(machineWidth(360), PAD_X, 0.75, true)).toBe(0.75);
  });

  test('keeps the solar panel on common phones and drops it on very narrow ones', () => {
    expect(showsSolar(machineWidth(360), PAD_X)).toBe(true);
    expect(showsSolar(machineWidth(320), PAD_X)).toBe(false);
  });
});
