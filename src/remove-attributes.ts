import type { Cheerio } from 'cheerio';
import type { AnyNode } from 'domhandler';

/**
 * Utility to remove specific attributes from all
 * child nodes of a given node.
 */
const removeAttributes = (el: Cheerio<AnyNode>, attrs: string[] | boolean) => {
  const attributesToRemove = attrs === true ? ['style'] : attrs;

  if (!Array.isArray(attributesToRemove) || attributesToRemove.length === 0) return el;

  const elements = el.find('*');
  for (const attr of attributesToRemove) elements.removeAttr(attr);
  return el;
};

export default removeAttributes;
