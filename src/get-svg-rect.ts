import { Resvg } from '@resvg/resvg-js';

const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';

/**
 * Calculate the intrinsic dimensions of an SVG using Resvg.
 *
 * Resvg requires the SVG namespace, which some source files omit, so a
 * temporary namespace is added when the root element has none.
 */
const getSvgRect = (svg: string) => {
  const namespacedSvg = /<svg\b[^>]*\bxmlns\s*=/.test(svg)
    ? svg
    : svg.replace(/<svg\b/, `<svg xmlns="${SVG_NAMESPACE}"`);
  const image = new Resvg(namespacedSvg, {
    logLevel: 'error',
    font: { loadSystemFonts: false },
  });
  const { width, height } = image;

  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    throw new Error('SVG dimensions must be positive finite numbers');
  }

  return { width, height };
};

export default getSvgRect;
