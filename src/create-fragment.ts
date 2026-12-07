import type { Cheerio, CheerioAPI } from 'cheerio';
import type { Element } from 'domhandler';

import getSvgRect from './get-svg-rect';

/** A validated fragment view and the dimensions needed to render it. */
export interface FragmentPlan {
  id: string;
  width: number;
  height: number;
}

/** Inputs needed to validate and size one fragment view. */
interface FragmentPlanOptions {
  inputId: string;
  svg: string;
  symbolId: string;
  fragmentIdentifier: (id: string) => string;
  usedIds: ReadonlySet<string>;
}

/**
 * Validate a fragment identifier and measure its source SVG without changing
 * the store.
 */
export const createFragmentPlan = ({
  inputId,
  svg,
  symbolId,
  fragmentIdentifier,
  usedIds,
}: FragmentPlanOptions): FragmentPlan => {
  const id = fragmentIdentifier(inputId);

  if (typeof id !== 'string' || !id) {
    throw new Error('fragmentIdentifier must return a non-empty string');
  }
  if (id === symbolId) {
    throw new Error('fragmentIdentifier must return an id different from the symbol id');
  }
  if (usedIds.has(id)) {
    throw new Error(`SVG id "${id}" is already in use`);
  }

  return { id, ...getSvgRect(svg) };
};

/**
 * Append a view and use pair to the sprite and return the next vertical
 * stacking offset.
 */
export const appendFragment = (
  document: CheerioAPI,
  parentSvg: Cheerio<Element>,
  symbolId: string,
  fragment: FragmentPlan,
  y: number
) => {
  const view = document('<view/>');
  view.attr({
    id: fragment.id,
    viewBox: `0 ${y} ${fragment.width} ${fragment.height}`,
  });

  const use = document('<use/>');
  use.attr({
    'xlink:href': `#${symbolId}`,
    width: String(fragment.width),
    height: String(fragment.height),
    x: '0',
    y: String(y),
  });

  parentSvg.append(view);
  parentSvg.append(use);

  return y + fragment.height;
};
