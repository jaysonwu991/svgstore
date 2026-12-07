/**
 * Sets attributes on an element, allowing values to be functions for dynamic updates.
 */
import type { SVGAttributes } from './types';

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
