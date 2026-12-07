import { beforeEach, describe, expect, it } from 'vitest';

import SVGStore from '../src';
import { doctype, FIXTURE_SVGS, svgNs } from './fixtures';

describe('SVGStore output', () => {
  let svgStore: SVGStore;

  beforeEach(() => {
    svgStore = new SVGStore();
  });

  it('creates a standalone SVG document by default', () => {
    expect(svgStore.toString()).toBe(doctype + svgNs + '<defs/></svg>');
  });

  it('creates an inline SVG element on request', () => {
    expect(svgStore.toString({ inline: true })).toBe('<svg><defs/></svg>');
  });

  it('exposes the current cheerio instance', () => {
    svgStore.add('icon', doctype + FIXTURE_SVGS.foo);

    expect(svgStore.element('svg')).toHaveLength(1);
    expect(svgStore.element('symbol').attr('id')).toBe('icon');
  });

  it('combines multiple SVGs', () => {
    svgStore.add('foo', doctype + FIXTURE_SVGS.foo).add('bar', doctype + FIXTURE_SVGS.bar);

    const expected =
      doctype +
      svgNs +
      '<defs>' +
      '<linear-gradient style="fill: red;"/>' +
      '<radial-gradient style="stroke: red;"/>' +
      '</defs>' +
      '<symbol id="foo" viewBox="0 0 100 100"><path style="fill: red;"/></symbol>' +
      '<symbol id="bar" viewBox="0 0 200 200"><rect style="stroke: red;"/></symbol>' +
      '</svg>';

    expect(svgStore.toString()).toBe(expected);
  });
});
