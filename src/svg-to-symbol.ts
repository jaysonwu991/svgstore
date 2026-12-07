import type { Cheerio, CheerioAPI } from 'cheerio';
import type { AnyNode } from 'domhandler';

/**
 * Move the contents of a source `<svg>` into a new `<symbol>` with the supplied
 * ID.
 */
const svgToSymbol = (id: string, child: CheerioAPI): Cheerio<AnyNode> => {
  const svgElem = child.root().children('svg');

  if (svgElem.length !== 1) {
    throw new Error('SVG input must contain exactly one root <svg> element');
  }

  const symbol = child('<symbol/>');

  symbol.attr('id', id);
  symbol.append(svgElem.contents());

  return symbol;
};

export default svgToSymbol;
