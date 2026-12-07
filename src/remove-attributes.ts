import type { Cheerio } from 'cheerio';
import type { AnyNode } from 'domhandler';

/**
 * Remove one or more attributes from all descendants of a node.
 *
 * `true` is shorthand for removing only `style`. `false` and an empty array
 * leave the document unchanged.
 */
const removeAttributes = (el: Cheerio<AnyNode>, attrs: string[] | boolean) => {
  const attributesToRemove = attrs === true ? ['style'] : attrs;

  if (!Array.isArray(attributesToRemove) || attributesToRemove.length === 0) return el;

  const elements = el.find('*');
  for (const attr of attributesToRemove) elements.removeAttr(attr);
  return el;
};

export default removeAttributes;
