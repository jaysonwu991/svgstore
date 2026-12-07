/** Source SVG attributes that are always meaningful on a generated symbol. */
const ALWAYS_COPY_ATTRS = ['viewBox', 'aria-labelledby', 'role'];

/**
 * Copy supported attributes from one node to another, preserving the default
 * symbol attributes and removing duplicate names.
 */
const copyAttributes = (
  a: { attr: (name: string, value?: string) => void },
  b: { attr: (name: string) => string | null },
  attrs: string[]
) => {
  for (const attr of new Set([...ALWAYS_COPY_ATTRS, ...attrs])) {
    if (!attr) continue;

    const value = b.attr(attr);
    if (value != null) a.attr(attr, value);
  }

  return a;
};

export default copyAttributes;
