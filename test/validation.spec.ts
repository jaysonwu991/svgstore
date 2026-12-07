import { beforeEach, describe, expect, it } from 'vitest';

import SVGStore from '../src';

describe('SVGStore validation', () => {
  let svgStore: SVGStore;

  beforeEach(() => {
    svgStore = new SVGStore();
  });

  it('rejects an empty or non-string SVG id', () => {
    expect(() => svgStore.add('', '<svg/>')).toThrow('SVG id must be a non-empty string');
    expect(() => svgStore.add(123 as never, '<svg/>')).toThrow('SVG id must be a non-empty string');
  });

  it('rejects input without exactly one SVG root', () => {
    expect(() => svgStore.add('invalid', '<div/>')).toThrow(
      'SVG input must contain exactly one root <svg> element'
    );
    expect(() => svgStore.add('duplicate', '<svg/><svg/>')).toThrow(
      'SVG input must contain exactly one root <svg> element'
    );
  });

  it('preserves nested SVG elements', () => {
    svgStore.add('nested', '<svg viewBox="0 0 20 20"><svg viewBox="0 0 10 10"><path/></svg></svg>');

    expect(svgStore.toString({ inline: true })).toBe(
      '<svg><defs/><symbol id="nested" viewBox="0 0 20 20">' +
        '<svg viewBox="0 0 10 10"><path/></svg>' +
        '</symbol></svg>'
    );
  });

  it('rejects duplicate symbol ids', () => {
    svgStore.add('duplicate', '<svg><path/></svg>');

    expect(() => svgStore.add('duplicate', '<svg><rect/></svg>')).toThrow(
      'SVG id "duplicate" is already in use'
    );
  });
});
