/**
 * Copies specific attributes from one node to another.
 */
const ALWAYS_COPY_ATTRS = ['viewBox', 'aria-labelledby', 'role'];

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
