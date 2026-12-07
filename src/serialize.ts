import type { CheerioAPI } from 'cheerio';

import { SELECTOR_SVG } from './constants';
import loadXml from './load-xml';
import setAttributes from './set-attributes';
import type { ResolvedSVGStoreOptions } from './types';

const TEMPLATE_DOCTYPE =
  '<?xml version="1.0" encoding="UTF-8"?>' +
  '<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" ' +
  '"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">';

/**
 * Serialize a cloned document so one-off root attributes and runtime flags do
 * not mutate the store.
 */
export const serializeSvg = (element: CheerioAPI, options: ResolvedSVGStoreOptions) => {
  const clone = loadXml(element.xml());
  const svg = clone(SELECTOR_SVG);

  setAttributes(svg, options.svgAttrs);
  if (options.inline) return clone.xml();

  svg.attr('xmlns', (_i, value) => value || 'http://www.w3.org/2000/svg');
  svg.attr('xmlns:xlink', (_i, value) => value || 'http://www.w3.org/1999/xlink');

  return TEMPLATE_DOCTYPE + clone.xml();
};
