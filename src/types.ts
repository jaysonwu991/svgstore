/**
 * An attribute value accepted by `svgAttrs` and `symbolAttrs`.
 *
 * Functions receive the attribute's current value and can retain, replace, or
 * remove it by returning `null`.
 */
export type SVGAttributeValue =
  | string
  | null
  | ((currentValue: string | undefined) => string | null);

/** A map of attribute names to values for an SVG or symbol element. */
export type SVGAttributes = Record<string, SVGAttributeValue>;

/**
 * Configuration shared by the store constructor, individual `add` calls, and
 * output serialization.
 *
 * Options passed later override earlier options without recursively merging
 * their values.
 */
export interface SVGStoreOptions {
  /** Remove attributes from descendants of `<defs>` during ingestion. */
  cleanDefs?: boolean | string[];
  /** Remove attributes from symbol descendants during ingestion. */
  cleanSymbols?: boolean | string[];
  /** Omit the XML declaration and doctype and avoid adding SVG namespaces. */
  inline?: boolean;
  /** Attributes to apply to the root `<svg>` while serializing. */
  svgAttrs?: SVGAttributes | false | null;
  /** Attributes to apply to each newly created `<symbol>`. */
  symbolAttrs?: SVGAttributes | false | null;
  /** Source SVG attributes to copy to each new `<symbol>`. */
  copyAttrs?: string[] | false | null;
  /** Prefix definition IDs so multiple source SVGs can coexist safely. */
  renameDefs?: boolean;
  /** Map an input ID to the ID of its generated SVG fragment view. */
  fragmentIdentifier?: ((id: string) => string) | null;
}

/** A complete option set after store defaults have been applied. */
export type ResolvedSVGStoreOptions = Required<SVGStoreOptions>;
