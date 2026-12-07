import { beforeEach, describe, expect, it, vi } from 'vitest';

const resvgDimensions = vi.hoisted(() => ({ width: 1, height: 1 }));

vi.mock('@resvg/resvg-js', () => ({
  Resvg: class {
    get width() {
      return resvgDimensions.width;
    }

    get height() {
      return resvgDimensions.height;
    }
  },
}));

import getSvgRect from '../src/get-svg-rect';

describe('getSvgRect', () => {
  beforeEach(() => {
    resvgDimensions.width = 120;
    resvgDimensions.height = 80;
  });

  it('returns Resvg dimensions', () => {
    expect(getSvgRect('<svg/>')).toEqual({ width: 120, height: 80 });
    expect(
      getSvgRect('<svg xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10"/></svg>')
    ).toEqual({ width: 120, height: 80 });
  });

  it.each([
    { width: 0, height: 80 },
    { width: 120, height: 0 },
    { width: Number.NaN, height: 80 },
    { width: 120, height: Number.POSITIVE_INFINITY },
  ])('rejects invalid dimensions: $width x $height', ({ width, height }) => {
    resvgDimensions.width = width;
    resvgDimensions.height = height;

    expect(() => getSvgRect('<svg/>')).toThrow('SVG dimensions must be positive finite numbers');
  });
});
