import type { Cheerio, CheerioAPI } from 'cheerio';
import type { AnyNode } from 'domhandler';

/**
 * Converts an <svg/> element to a <symbol/>.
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
