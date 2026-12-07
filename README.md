# SVGStore

This repo is a TypeScript fork of [svgstore](https://github.com/svgstore/svgstore) with ES Module support. It is built with [Vite](https://vite.dev/) and tested with [Vitest](https://vitest.dev/).

SVGStore combines multiple SVG files into one sprite using `<symbol>` elements.

## Installation

```sh
pnpm add @jayson991/svgstore
```

## Usage

### ES Modules

```javascript
import fs from 'node:fs';
import SVGStore from '@jayson991/svgstore';

const sprites = new SVGStore()
  .add('unicorn', fs.readFileSync('./unicorn.svg', 'utf8'))
  .add('rainbow', fs.readFileSync('./rainbow.svg', 'utf8'));

fs.writeFileSync('./sprites.svg', sprites.toString());
```

### CommonJS

```javascript
const fs = require('node:fs');
const SVGStore = require('@jayson991/svgstore');

const sprites = new SVGStore()
  .add('unicorn', fs.readFileSync('./unicorn.svg', 'utf8'))
  .add('rainbow', fs.readFileSync('./rainbow.svg', 'utf8'));

fs.writeFileSync('./sprites.svg', sprites.toString());
```

## Sprite Usage

Use the resulting file from markup:

```html
<svg role="img">
  <use xlink:href="./sprites.svg#unicorn"></use>
</svg>
<svg role="img">
  <use xlink:href="./sprites.svg#rainbow"></use>
</svg>
```

See the [examples](./docs/examples) directory for a complete example.

## SVG Fragment Identifiers

Set `fragmentIdentifier` to generate `<view>` and `<use>` pairs for
[SVG fragment identifiers](https://css-tricks.com/svg-fragment-identifiers-work/).
This lets you load individual sprites through an `<img>` element.

```javascript
const sprites = new SVGStore({
  fragmentIdentifier: (id) => `view-${id}`,
})
  .add('unicorn', fs.readFileSync('./unicorn.svg', 'utf8'))
  .add('rainbow', fs.readFileSync('./rainbow.svg', 'utf8'));
```

```html
<img src="./sprites.svg#view-unicorn" alt="" /> <img src="./sprites.svg#view-rainbow" alt="" />
```

Dimensions are calculated with [`@resvg/resvg-js`](https://github.com/yisibl/resvg-js),
including SVGs without explicit `width`, `height`, or `viewBox` attributes.
Fragment identifiers require the Node.js CJS or ESM entrypoints.

## API

### `new SVGStore([options])`

Creates a sprite container. Options can also be supplied to `.add()` for an
individual SVG.

- `cleanDefs`: `boolean | string[]` (default `false`) removes `style`
  attributes from `<defs>`, or removes the listed attributes.
- `cleanSymbols`: `boolean | string[]` (default `false`) removes `style`
  attributes from `<symbol>`, or removes the listed attributes.
- `inline`: `boolean` (default `false`) omits the XML declaration, doctype, and
  namespace attributes from output.
- `svgAttrs`: `object` (default `{}`) sets attributes on the root `<svg>`.
  Values may be functions that receive the current value. Set a value to
  `null` to remove the attribute.
- `symbolAttrs`: `object` (default `{}`) sets attributes on each `<symbol>`.
  Values may be functions that receive the current value. Set a value to
  `null` to remove the attribute.
- `copyAttrs`: `string[]` (default `[]`) copies additional source SVG
  attributes to each `<symbol>`. `viewBox`, `aria-labelledby`, and `role` are
  always copied.
- `renameDefs`: `boolean` (default `false`) prefixes IDs in `<defs>` with the
  sprite ID to avoid collisions.
- `fragmentIdentifier`: `(id: string) => string` (default `null`) enables SVG
  fragment identifiers.

### `.element`

The current Cheerio document instance.

### `.add(id, svg[, options]): SVGStore`

Appends an SVG and returns the store for chaining.

- `id`: unique symbol identifier.
- `svg`: raw SVG XML.
- `options`: optional per-SVG overrides.

### `.toString([options]): string`

Returns the sprite as XML. Pass `{ inline: true }` to omit the XML declaration,
doctype, and namespace attributes.

## Development

```sh
pnpm test
pnpm run test:coverage
pnpm run lint
pnpm run lint:fix
pnpm run check:size
pnpm run build
pnpm run test:package
pnpm run example
```

## License

MIT
