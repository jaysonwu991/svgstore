import { beforeEach, describe, expect, it } from 'vitest';

import SVGStore from '../src';
import { doctype, FIXTURE_SVGS } from './fixtures';

describe('SVGStore definition renaming', () => {
  let svgStore: SVGStore;

  beforeEach(() => {
    svgStore = new SVGStore({ renameDefs: true });
  });

  it('prefixes definition IDs and updates references', () => {
    svgStore.add('defs_with_id', doctype + FIXTURE_SVGS.defsWithId);

    const expected =
      '<svg><defs>' +
      '<linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="defs_with_id_a">' +
      '<stop stop-color="#FFF" offset="0%"/>' +
      '<stop stop-color="#F0F0F0" offset="100%"/>' +
      '</linearGradient>' +
      '<path id="defs_with_id_b" d=""/>' +
      '</defs>' +
      '<symbol id="defs_with_id">' +
      '<path fill="url(#defs_with_id_a)" fill-rule="nonzero" d=""/>' +
      '<use xlink:href="#defs_with_id_b"/>' +
      '<use fill-rule="nonzero" xlink:href="#defs_with_id_b"/>' +
      '<path fill="url(#defs_with_id_a)" fill-rule="nonzero" d=""/>' +
      '</symbol></svg>';

    expect(svgStore.toString({ inline: true })).toBe(expected);
  });

  it('leaves definitions without IDs unchanged', () => {
    svgStore.add(
      'sprite',
      '<svg><defs><linearGradient/><path id="paint"/></defs><use href="#paint"/></svg>'
    );

    const output = svgStore.toString({ inline: true });

    expect(output).toContain('<linearGradient/><path id="sprite_paint"/>');
    expect(output).toContain('<use href="#sprite_paint"/>');
    expect(output).not.toContain('sprite_undefined');
  });
});
