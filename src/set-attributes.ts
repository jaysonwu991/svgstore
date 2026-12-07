import type { SVGAttributes } from './types';

/**
 * Apply an attribute map to an element.
 *
 * Functional values receive the current attribute value. The map itself is
 * ignored when it is false, null, or otherwise not an object.
 */
const setAttributes = (
  el: {
    attr: {
      (name: string): string | undefined;
      (name: string, value: string | null): unknown;
    };
  },
  attrs: SVGAttributes | false | null | undefined
) => {
  if (!attrs || typeof attrs !== 'object') return el;

  for (const [attr, value] of Object.entries(attrs)) {
    const newValue = typeof value === 'function' ? value(el.attr(attr)) : value;
    el.attr(attr, newValue);
  }

  return el;
};

export default setAttributes;
