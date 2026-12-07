# SVGStore

SVGStore combines multiple SVG documents into a single SVG sprite. Each input
becomes a `<symbol>` that can be referenced by ID with `<use>`.

This TypeScript fork of [svgstore](https://github.com/svgstore/svgstore) ships
CommonJS, ES module, and browser UMD builds. It is built with
[Vite](https://vite.dev/) and tested with [Vitest](https://vitest.dev/).

## Requirements

The Node.js entrypoints support Node.js `^24.0.0` and `^26.0.0`. The UMD build
can be loaded directly in a browser.

## Installation

```sh
pnpm add @jayson991/svgstore
```

## Quick start

```js
import fs from 'node:fs';
import SVGStore from '@jayson991/svgstore';

const sprite = new SVGStore()
  .add('unicorn', fs.readFileSync('./unicorn.svg', 'utf8'))
  .add('rainbow', fs.readFileSync('./rainbow.svg', 'utf8'));

fs.writeFileSync('./sprites.svg', sprite.toString());
```

With CommonJS, import the same constructor using `require`:

```js
const SVGStore = require('@jayson991/svgstore');
```

The UMD build exposes an `SVGStore` global:

```html
<script src="https://unpkg.com/@jayson991/svgstore"></script>
<script>
  const sprite = new SVGStore().add('icon', '<svg viewBox="0 0 24 24"><path/></svg>');
</script>
```

TypeScript declarations are included with the Node.js entrypoints.

The inputs may include an XML declaration or doctype. Each input must contain
exactly one root `<svg>` element; its contents are moved into a `<symbol>`
named by the ID passed to `.add()`.

The default output is a standalone SVG document with an XML declaration,
doctype, and the standard SVG namespaces. Pass `{ inline: true }` to output an
inline `<svg>` element instead.

## Using a sprite

Reference a symbol by combining the sprite URL with the symbol ID:

```html
<svg role="img" aria-label="Unicorn">
  <use href="./sprites.svg#unicorn"></use>
</svg>

<svg role="img" aria-label="Rainbow">
  <use href="./sprites.svg#rainbow"></use>
</svg>
```

Use the `xlink:href` form instead when supporting SVG implementations that do
not understand the unqualified `href` attribute.

See [`docs/examples`](./docs/examples) for a complete browser example.

## SVG fragment identifiers

SVG fragment identifiers allow a sprite URL to act as a standalone SVG image.
Set `fragmentIdentifier` to generate a `<view>` and `<use>` pair for every
sprite entry:

```js
const sprite = new SVGStore({
  fragmentIdentifier: (id) => `view-${id}`,
}).add('unicorn', fs.readFileSync('./unicorn.svg', 'utf8'));
```

```html
<img src="./sprites.svg#view-unicorn" alt="Unicorn" />
```

The callback receives the ID passed to `.add()`. Each returned fragment ID must
be non-empty and distinct from every symbol and fragment ID already in the
sprite.

Dimensions are calculated with
[`@resvg/resvg-js`](https://github.com/yisibl/resvg-js). This also handles SVGs
without explicit `width`, `height`, or `viewBox` attributes. Fragment identifier
generation requires a Node.js CJS or ESM entrypoint; the browser UMD build
throws when that option is used.

## API

### `new SVGStore([options])`

Creates an empty sprite container. Constructor options establish the defaults
for the store. The same options can be passed to `.add()` to override the
defaults for one input.

| Option               | Type                               | Default | Description                                                                                                                   |
| -------------------- | ---------------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `cleanDefs`          | `boolean \| string[]`              | `false` | `true` removes `style` attributes from descendants of `<defs>`; an array removes the named attributes from those descendants. |
| `cleanSymbols`       | `boolean \| string[]`              | `false` | `true` removes `style` attributes from descendants of the new `<symbol>`; an array removes the named attributes.              |
| `inline`             | `boolean`                          | `false` | Omits the XML declaration and doctype and does not add SVG namespace attributes to the output.                                |
| `svgAttrs`           | `object \| false \| null`          | `{}`    | Sets attributes on the root `<svg>` when output is serialized.                                                                |
| `symbolAttrs`        | `object \| false \| null`          | `{}`    | Sets attributes on each new `<symbol>`.                                                                                       |
| `copyAttrs`          | `string[] \| false \| null`        | `[]`    | Copies additional attributes from the input `<svg>` to its `<symbol>`.                                                        |
| `renameDefs`         | `boolean`                          | `false` | Prefixes definition IDs with the ID passed to `.add()` and updates matching `<use>` and `fill` references.                    |
| `fragmentIdentifier` | `((id: string) => string) \| null` | `null`  | Enables SVG fragment identifier output.                                                                                       |

Attribute maps use strings or functions that receive the current value. Return
`null` to remove an attribute. Passing `false` or `null` for an attribute map
disables it, and passing `false`, `null`, or an empty array for
`cleanDefs`/`cleanSymbols`/`copyAttrs` performs no extra transformation.

`viewBox`, `aria-labelledby`, and `role` are always copied from the source
`<svg>` unless the input does not define them. Attributes are applied in this
order: copy attributes, apply `symbolAttrs`, then validate the final symbol ID.

Per-input options are a shallow override of the store defaults. Definition
cleaning, renaming, and attribute copying happen when `.add()` is called; they
do not retroactively change previously added inputs.

### `.element`

The live Cheerio document used by the store. It can be inspected or modified
directly, but changes made through it become part of subsequent output.

### `.add(id, svg[, options]): SVGStore`

Appends an SVG and returns the store, so calls can be chained.

- `id` must be a non-empty string.
- `svg` must be SVG XML containing exactly one root `<svg>` element.
- `options` overrides the store defaults for this input.

`.add()` throws if the final symbol ID duplicates an existing symbol or fragment
ID, if the input has no unique root `<svg>`, or if fragment dimensions cannot be
calculated.

### `.toString([options]): string`

Serializes the collected definitions, symbols, and optional fragment views.
`inline` and `svgAttrs` are applied at output time. An `svgAttrs` object passed
to `.toString()` replaces the configured map for that call instead of merging
with it. Serialization does not mutate the stored document.

## Development

```sh
pnpm test              # Run the test suite
pnpm run test:coverage # Run tests with coverage thresholds
pnpm run lint          # Lint and check source formatting
pnpm run lint:fix      # Apply lint and formatting fixes
pnpm run format:check  # Check formatting across the repository
pnpm run check:size    # Enforce the source file line limit
pnpm run build         # Build CJS, ESM, UMD, and type declarations
pnpm run test:package  # Verify the built package entrypoints
pnpm run example       # Rebuild the example sprite
```

## Releases

Draft releases are maintained from conventional-commit pull requests merged
into `main`. Release Drafter determines the next semantic version, groups
changes in the draft, and applies matching type labels to incoming pull
requests. Publishing a draft release creates its `v*` tag, which starts the npm
trusted-publishing workflow. That workflow applies the tag version to
`package.json` before building and publishing the package.

## License

[MIT](./LICENSE)
