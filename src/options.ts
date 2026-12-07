import type { ResolvedSVGStoreOptions, SVGStoreOptions } from './types';

/** Defaults used when a caller does not provide an option. */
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

/**
 * Apply a shallow set of overrides to a complete option set.
 *
 * Attribute maps are intentionally replaced rather than deeply merged so a
 * per-add or per-output option has predictable scope.
 */
export const resolveOptions = (
  base: ResolvedSVGStoreOptions,
  overrides: SVGStoreOptions = {}
): ResolvedSVGStoreOptions => ({ ...base, ...overrides });
