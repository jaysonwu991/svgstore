import { describe, expect, it, vi } from 'vitest';

import SVGStore from '../src';
import copyAttributes from '../src/copy-attributes';
import loadXml from '../src/load-xml';
import removeAttributes from '../src/remove-attributes';
import setAttributes from '../src/set-attributes';

describe('attribute helpers', () => {
  it('copies each supported source attribute once', () => {
    const target = { attr: vi.fn<(name: string, value?: string) => void>() };
    const source = {
      attr: vi.fn<(name: string) => string | null>((name) => {
        const attrs: Record<string, string> = {
          viewBox: '0 0 10 10',
          role: 'img',
        };
        return attrs[name] ?? null;
      }),
    };

    copyAttributes(target, source, ['', 'role', 'missing']);

    expect(target.attr).toHaveBeenCalledTimes(2);
    expect(target.attr).toHaveBeenNthCalledWith(1, 'viewBox', '0 0 10 10');
    expect(target.attr).toHaveBeenNthCalledWith(2, 'role', 'img');
  });

  it('ignores invalid attribute maps', () => {
    const element = {
      attr: vi.fn<(name: string, value?: string | null) => string | undefined>(),
    };

    expect(setAttributes(element, null as never)).toBe(element);
    expect(setAttributes(element, 'invalid' as never)).toBe(element);
    expect(element.attr).not.toHaveBeenCalled();
  });

  it('resolves functional attributes and removes null values', () => {
    const document = loadXml('<svg title="old" fill="red"/>');
    const svg = document('svg');

    expect(
      setAttributes(svg, {
        fill: () => null,
        title: (current) => `${current ?? 'untitled'}-new`,
      })
    ).toBe(svg);
    expect(document.xml()).toBe('<svg title="old-new"/>');
  });

  it('removes one or more attributes from all descendants', () => {
    const document = loadXml(
      '<svg><g style="display:none" fill="red"><path style="fill:red" fill="blue"/></g></svg>'
    );
    const svg = document('svg');

    expect(removeAttributes(svg, true)).toBe(svg);
    expect(document.xml()).toBe('<svg><g fill="red"><path fill="blue"/></g></svg>');

    expect(removeAttributes(svg, ['fill'])).toBe(svg);
    expect(document.xml()).toBe('<svg><g><path/></g></svg>');
  });

  it('returns unchanged for empty attribute lists', () => {
    const document = loadXml('<svg><path style="fill:red"/></svg>');
    const svg = document('svg');

    expect(removeAttributes(svg, false)).toBe(svg);
    expect(removeAttributes(svg, [])).toBe(svg);
    expect(document.xml()).toBe('<svg><path style="fill:red"/></svg>');
  });

  it('falls back to empty option maps at runtime', () => {
    const svgStore = new SVGStore({
      copyAttrs: null as never,
      symbolAttrs: null as never,
      svgAttrs: null as never,
    });

    svgStore.add('icon', '<svg><path/></svg>');

    expect(svgStore.toString({ inline: true, svgAttrs: null })).toBe(
      '<svg><defs/><symbol id="icon"><path/></symbol></svg>'
    );
  });
});
