import { beforeEach, describe, expect, it } from 'vitest';

import SVGStore from '../src';
import { doctype, FIXTURE_SVGS, svgNs } from './fixtures';

describe('SVGStore attribute copying', () => {
  let svgStore: SVGStore;

  beforeEach(() => {
    svgStore = new SVGStore();
  });

  it('preserves viewBox, aria-labelledby, and role by default', () => {
    svgStore.add('quux', FIXTURE_SVGS.quux);

    const expected =
      doctype +
      svgNs +
      '<defs/>' +
      '<symbol id="quux" viewBox="0 0 200 200" aria-labelledby="titleId" role="img">' +
      '<title id="titleId">A boxy shape</title><rect/>' +
      '</symbol>' +
      '</svg>';

    expect(svgStore.toString()).toBe(expected);
  });

  it('copies custom attributes without duplicating defaults', () => {
    svgStore = new SVGStore({
      copyAttrs: ['preserveAspectRatio', 'take-me-too', 'role'],
    });
    svgStore.add('corge', FIXTURE_SVGS.corge);

    expect(svgStore.toString()).toContain(
      '<symbol id="corge" viewBox="0 0 200 200" aria-labelledby="titleId" role="img" ' +
        'preserveAspectRatio="xMinYMax" take-me-too="foo">'
    );
  });
});
