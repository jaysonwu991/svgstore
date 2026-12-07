import type { Cheerio, CheerioAPI } from 'cheerio';
import type { Element } from 'domhandler';

import getSvgRect from './get-svg-rect';

export interface FragmentPlan {
  id: string;
  width: number;
  height: number;
}

interface FragmentPlanOptions {
  inputId: string;
  svg: string;
  symbolId: string;
  fragmentIdentifier: (id: string) => string;
  usedIds: ReadonlySet<string>;
}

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
