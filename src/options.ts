import type { ResolvedSVGStoreOptions, SVGStoreOptions } from './types';

export const DEFAULT_OPTIONS: ResolvedSVGStoreOptions = {
  cleanDefs: false,
  cleanSymbols: false,
  inline: false,
  svgAttrs: {},
  symbolAttrs: {},
  copyAttrs: [],
  renameDefs: false,
  fragmentIdentifier: null,
};

export const resolveOptions = (
  base: ResolvedSVGStoreOptions,
  overrides: SVGStoreOptions = {}
): ResolvedSVGStoreOptions => ({ ...base, ...overrides });
