export type SVGAttributeValue =
  | string
  | null
  | ((currentValue: string | undefined) => string | null);

export type SVGAttributes = Record<string, SVGAttributeValue>;

export interface SVGStoreOptions {
  cleanDefs?: boolean | string[];
  cleanSymbols?: boolean | string[];
  inline?: boolean;
  svgAttrs?: SVGAttributes | false | null;
  symbolAttrs?: SVGAttributes | false | null;
  copyAttrs?: string[] | false | null;
  renameDefs?: boolean;
  fragmentIdentifier?: ((id: string) => string) | null;
}

export type ResolvedSVGStoreOptions = Required<SVGStoreOptions>;
