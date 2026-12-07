import { beforeEach, describe, expect, it } from 'vitest';

import SVGStore from '../src';
import { doctype, FIXTURE_SVGS, svgNs } from './fixtures';

describe('SVG fragment identifiers', () => {
  let svgStore: SVGStore;

  beforeEach(() => {
    svgStore = new SVGStore({ fragmentIdentifier: (id) => `view-${id}` });
  });

  it('adds stacked view/use pairs', () => {
    svgStore.add('foo', doctype + FIXTURE_SVGS.foo).add('bar', doctype + FIXTURE_SVGS.bar);

    const expected =
      doctype +
      svgNs +
      '<defs>' +
      '<linear-gradient style="fill: red;"/>' +
      '<radial-gradient style="stroke: red;"/>' +
      '</defs>' +
      '<symbol id="foo" viewBox="0 0 100 100"><path style="fill: red;"/></symbol>' +
      '<view id="view-foo" viewBox="0 0 100 100"/>' +
      '<use xlink:href="#foo" width="100" height="100" x="0" y="0"/>' +
      '<symbol id="bar" viewBox="0 0 200 200"><rect style="stroke: red;"/></symbol>' +
      '<view id="view-bar" viewBox="0 100 200 200"/>' +
      '<use xlink:href="#bar" width="200" height="200" x="0" y="100"/>' +
      '</svg>';

    expect(svgStore.toString()).toBe(expected);
  });

  it('references final symbol IDs after symbol attribute changes', () => {
    svgStore = new SVGStore({
      fragmentIdentifier: (id) => `fragment-${id}`,
      symbolAttrs: { id: (id) => `icon-${id}` },
    });
    svgStore.add('foo', FIXTURE_SVGS.foo);

    expect(svgStore.toString()).toContain(
      '<view id="fragment-foo" viewBox="0 0 100 100"/>' +
        '<use xlink:href="#icon-foo" width="100" height="100" x="0" y="0"/>'
    );
  });

  it('calculates dimensions without width, height, or viewBox', () => {
    svgStore.add('box', '<svg><rect width="30" height="20"/></svg>');

    expect(svgStore.toString()).toContain(
      '<view id="view-box" viewBox="0 0 30 20"/>' +
        '<use xlink:href="#box" width="30" height="20" x="0" y="0"/>'
    );
  });

  it('rejects invalid fragment IDs', () => {
    const missingSymbolId = new SVGStore({
      fragmentIdentifier: (id) => `view-${id}`,
      symbolAttrs: { id: null },
    });
    expect(() => missingSymbolId.add('foo', FIXTURE_SVGS.foo)).toThrow(
      'SVG symbol must have an id'
    );

    const duplicateId = new SVGStore({ fragmentIdentifier: (id) => id });
    expect(() => duplicateId.add('foo', FIXTURE_SVGS.foo)).toThrow(
      'fragmentIdentifier must return an id different from the symbol id'
    );

    const emptyId = new SVGStore({ fragmentIdentifier: () => '' });
    expect(() => emptyId.add('foo', FIXTURE_SVGS.foo)).toThrow(
      'fragmentIdentifier must return a non-empty string'
    );

    const nonStringId = new SVGStore({
      fragmentIdentifier: () => 123 as unknown as string,
    });
    expect(() => nonStringId.add('foo', FIXTURE_SVGS.foo)).toThrow(
      'fragmentIdentifier must return a non-empty string'
    );
  });

  it('rejects fragment IDs that collide with existing IDs', () => {
    svgStore.add('foo', FIXTURE_SVGS.foo);

    expect(() => svgStore.add('view-foo', FIXTURE_SVGS.bar)).toThrow(
      'SVG id "view-foo" is already in use'
    );

    const repeatedId = new SVGStore({ fragmentIdentifier: () => 'view' });
    repeatedId.add('foo', FIXTURE_SVGS.foo);
    expect(() => repeatedId.add('bar', FIXTURE_SVGS.bar)).toThrow(
      'SVG id "view" is already in use'
    );
  });
});
