import type { Cheerio, CheerioAPI } from 'cheerio';
import type { Element } from 'domhandler';

import { SELECTOR_DEFS, SELECTOR_SVG, TEMPLATE_SVG } from './constants';
import { appendFragment, createFragmentPlan, type FragmentPlan } from './create-fragment';
import { ingestSvg, type IngestedSvg } from './ingest-svg';
import loadXml from './load-xml';
import { DEFAULT_OPTIONS, resolveOptions } from './options';
import { serializeSvg } from './serialize';
import type { ResolvedSVGStoreOptions, SVGStoreOptions } from './types';

/**
 * Collects SVG documents into a sprite containing shared definitions,
 * `<symbol>` elements, and optional SVG fragment views.
 */
export default class SVGStore {
  /** The live Cheerio document backing the sprite. */
  readonly element: CheerioAPI;
  private options: ResolvedSVGStoreOptions;
  private parentSvg: Cheerio<Element>;
  private parentDefs: Cheerio<Element>;
  /** The vertical offset used to stack the next fragment view. */
  private currentY = 0;
  /** Tracks symbol and fragment IDs so the generated sprite stays unambiguous. */
  private readonly usedIds = new Set<string>();

  /** Create an empty sprite, optionally configuring behavior for future inputs. */
  constructor(options: SVGStoreOptions = {}) {
    this.options = resolveOptions(DEFAULT_OPTIONS, options);
    this.element = loadXml(TEMPLATE_SVG);
    this.parentSvg = this.element(SELECTOR_SVG);
    this.parentDefs = this.element(SELECTOR_DEFS);
  }

  /**
   * Ingest one SVG document as a symbol and optionally generate its fragment
   * view.
   */
  add(id: string, file: string, options: SVGStoreOptions = {}) {
    if (typeof id !== 'string' || !id.trim()) {
      throw new Error('SVG id must be a non-empty string');
    }

    const addOptions = resolveOptions(this.options, options);
    const ingested = ingestSvg(id, file, addOptions);

    if (this.usedIds.has(ingested.symbolId)) {
      throw new Error(`SVG id "${ingested.symbolId}" is already in use`);
    }

    const fragment = this.createFragment(id, file, ingested, addOptions);
    this.commitIngestedSvg(ingested);

    if (fragment) {
      this.currentY = appendFragment(
        this.element,
        this.parentSvg,
        ingested.symbolId,
        fragment,
        this.currentY
      );
      this.usedIds.add(fragment.id);
    }

    return this;
  }

  /** Serialize the current sprite without mutating the stored document. */
  toString(options: SVGStoreOptions = {}) {
    return serializeSvg(this.element, resolveOptions(this.options, options));
  }

  /** Calculate fragment dimensions and validate the generated ID before mutation. */
  private createFragment(
    id: string,
    file: string,
    ingested: IngestedSvg,
    options: ResolvedSVGStoreOptions
  ): FragmentPlan | undefined {
    if (typeof options.fragmentIdentifier !== 'function') return undefined;

    return createFragmentPlan({
      inputId: id,
      svg: file,
      symbolId: ingested.symbolId,
      fragmentIdentifier: options.fragmentIdentifier,
      usedIds: this.usedIds,
    });
  }

  /** Add validated content to the live document and reserve its symbol ID. */
  private commitIngestedSvg(ingested: IngestedSvg) {
    this.parentDefs.append(ingested.defs);
    this.parentSvg.append(ingested.symbol);
    this.usedIds.add(ingested.symbolId);
  }
}
