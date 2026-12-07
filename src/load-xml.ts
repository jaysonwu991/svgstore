import { load, type CheerioAPI } from 'cheerio';

/**
 * Parse SVG markup into a Cheerio document with XML, rather than HTML,
 * semantics.
 */
const loadXml = (text: string): CheerioAPI =>
  load(text, {
    xmlMode: true,
  });

export default loadXml;
