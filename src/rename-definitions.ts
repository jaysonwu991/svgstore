import type { CheerioAPI } from 'cheerio';

const SELECTOR_DEFS = 'defs';

/**
 * Prefix IDs on direct `<defs>` children and update `<use href>` and
 * `fill="url(#...)"` references inside the same source document.
 */
const renameDefinitions = (id: string, child: CheerioAPI) => {
  const useElements = child('use').toArray();
  const fillElements = child('[fill]').toArray();

  child(SELECTOR_DEFS)
    .children()
    .each((_i, elem) => {
      const element = child(elem);
      const oldDefId = element.attr('id');

      if (!oldDefId) return;

      const newDefId = `${id}_${oldDefId}`;
      element.attr('id', newDefId);

      const hrefLink = `#${oldDefId}`;
      for (const use of useElements) {
        const useElement = child(use);
        const property = ['xlink:href', 'href'].find((prop) => useElement.prop(prop) === hrefLink);
        if (property) useElement.attr(property, `#${newDefId}`);
      }

      const fillLink = `url(#${oldDefId})`;
      for (const fillElement of fillElements) {
        const fill = child(fillElement);
        if (fill.attr('fill') === fillLink) {
          fill.attr('fill', `url(#${newDefId})`);
        }
      }
    });
};

export default renameDefinitions;
