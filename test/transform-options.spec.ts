import { beforeEach, describe, expect, it } from 'vitest';

import SVGStore from '../src';
import { doctype, FIXTURE_SVGS, svgNs } from './fixtures';

describe('SVGStore transformations', () => {
  let svgStore: SVGStore;

  beforeEach(() => {
    svgStore = new SVGStore();
  });

  it('cleans defs globally and with per-SVG overrides', () => {
    svgStore = new SVGStore({ cleanDefs: true });
    svgStore
      .add('foo', doctype + FIXTURE_SVGS.foo)
      .add('bar', doctype + FIXTURE_SVGS.bar)
      .add('baz', doctype + FIXTURE_SVGS.baz, { cleanDefs: [] })
      .add('qux', doctype + FIXTURE_SVGS.qux, { cleanDefs: ['fill'] });

    const expected =
      doctype +
      svgNs +
      '<defs>' +
      '<linear-gradient/><radial-gradient/>' +
      '<linear-gradient style="fill: red;"/>' +
      '<radial-gradient style="stroke: red;"/>' +
      '</defs>' +
      '<symbol id="foo" viewBox="0 0 100 100"><path style="fill: red;"/></symbol>' +
      '<symbol id="bar" viewBox="0 0 200 200"><rect style="stroke: red;"/></symbol>' +
      '<symbol id="baz" viewBox="0 0 200 200"><path style="fill: red;"/></symbol>' +
      '<symbol id="qux" viewBox="0 0 200 200"><rect style="stroke: red;" fill="blue"/></symbol>' +
      '</svg>';

    expect(svgStore.toString()).toBe(expected);
  });

  it('cleans symbols globally and with per-SVG overrides', () => {
    svgStore = new SVGStore({ cleanSymbols: true });
    svgStore
      .add('foo', doctype + FIXTURE_SVGS.foo)
      .add('bar', doctype + FIXTURE_SVGS.bar)
      .add('baz', doctype + FIXTURE_SVGS.baz, { cleanSymbols: [] })
      .add('qux', doctype + FIXTURE_SVGS.qux, { cleanSymbols: ['fill'] });

    const expected =
      doctype +
      svgNs +
      '<defs>' +
      '<linear-gradient style="fill: red;"/>' +
      '<radial-gradient style="stroke: red;"/>' +
      '<linear-gradient style="fill: red;"/>' +
      '<radial-gradient style="stroke: red;" fill="blue"/>' +
      '</defs>' +
      '<symbol id="foo" viewBox="0 0 100 100"><path/></symbol>' +
      '<symbol id="bar" viewBox="0 0 200 200"><rect/></symbol>' +
      '<symbol id="baz" viewBox="0 0 200 200"><path style="fill: red;"/></symbol>' +
      '<symbol id="qux" viewBox="0 0 200 200"><rect style="stroke: red;"/></symbol>' +
      '</svg>';

    expect(svgStore.toString()).toBe(expected);
  });

  it('sets and removes symbol attributes', () => {
    svgStore = new SVGStore({
      symbolAttrs: {
        viewBox: null,
        id: (id) => `icon-${id}`,
      },
    });
    svgStore.add('foo', doctype + FIXTURE_SVGS.foo).add('bar', doctype + FIXTURE_SVGS.bar);

    const expected =
      '<svg><defs>' +
      '<linear-gradient style="fill: red;"/>' +
      '<radial-gradient style="stroke: red;"/>' +
      '</defs>' +
      '<symbol id="icon-foo"><path style="fill: red;"/></symbol>' +
      '<symbol id="icon-bar"><rect style="stroke: red;"/></symbol>' +
      '</svg>';

    expect(svgStore.toString({ inline: true })).toBe(expected);
  });

  it('sets root SVG attributes', () => {
    svgStore = new SVGStore({
      svgAttrs: {
        id: 'spritesheet',
        style: 'display: none',
      },
    });
    svgStore.add('foo', doctype + FIXTURE_SVGS.foo);

    expect(svgStore.toString({ inline: true })).toContain(
      '<svg id="spritesheet" style="display: none"><defs>'
    );
  });

  it('replaces root attributes for one output without mutating the store', () => {
    svgStore = new SVGStore({
      svgAttrs: {
        id: 'base',
        style: 'display: none',
      },
    });

    expect(svgStore.toString({ inline: true, svgAttrs: { id: 'override' } })).toBe(
      '<svg id="override"><defs/></svg>'
    );
    expect(svgStore.toString({ inline: true })).toBe(
      '<svg id="base" style="display: none"><defs/></svg>'
    );
  });
});
