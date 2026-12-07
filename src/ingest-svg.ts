import type { Cheerio } from 'cheerio';
import type { AnyNode } from 'domhandler';

import copyAttributes from './copy-attributes';
import { SELECTOR_DEFS, SELECTOR_SVG } from './constants';
import loadXml from './load-xml';
import removeAttributes from './remove-attributes';
import renameDefinitions from './rename-definitions';
import setAttributes from './set-attributes';
import svgToSymbol from './svg-to-symbol';
import type { ResolvedSVGStoreOptions } from './types';

/** The document fragments produced while transforming one source SVG. */
export interface IngestedSvg {
  defs: Cheerio<AnyNode>;
  symbol: Cheerio<AnyNode>;
  symbolId: string;
}

/**
 * Transform one SVG into a symbol and separate its definitions so they can be
 * appended to the sprite's shared `<defs>` container.
 */
export const ingestSvg = (
  id: string,
  file: string,
  options: ResolvedSVGStoreOptions
): IngestedSvg => {
  const document = loadXml(file);
  const defs = document(SELECTOR_DEFS);

  removeAttributes(defs, options.cleanDefs);
  if (options.renameDefs) renameDefinitions(id, document);

  const defsContents = defs.contents();
  defs.remove();

  const sourceSvg = document.root().children(SELECTOR_SVG);
  const symbol = svgToSymbol(id, document);

  removeAttributes(symbol, options.cleanSymbols);
  copyAttributes(
    { attr: (name, value) => symbol.attr(name, value) },
    { attr: (name) => sourceSvg.attr(name) ?? null },
    Array.isArray(options.copyAttrs) ? options.copyAttrs : []
  );
  setAttributes(symbol, options.symbolAttrs);

  const symbolId = symbol.attr('id');
  if (!symbolId) {
    throw new Error('SVG symbol must have an id');
  }

  return { defs: defsContents, symbol, symbolId };
};
