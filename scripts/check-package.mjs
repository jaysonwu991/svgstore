import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

import ESMStore from '@jayson991/svgstore';

const require = createRequire(import.meta.url);
const CJSStore = require('@jayson991/svgstore');
const source = '<svg viewBox="0 0 20 10"><path/></svg>';

for (const [name, SVGStore] of [
  ['ESM', ESMStore],
  ['CJS', CJSStore],
]) {
  const output = new SVGStore({ fragmentIdentifier: (id) => `view-${id}` })
    .add('icon', source)
    .toString();

  assert.match(output, /<view id="view-icon" viewBox="0 0 20 10"\/>/, `${name} fragments`);
}

const context = { atob, TextDecoder, TextEncoder };
vm.runInNewContext(fs.readFileSync('lib/umd/src/index.js', 'utf8'), context);

const UMDStore = context.SVGStore;
const umdOutput = new UMDStore().add('icon', source).toString();
assert.match(umdOutput, /<symbol id="icon" viewBox="0 0 20 10">/, 'UMD symbols');

assert.throws(
  () => new UMDStore({ fragmentIdentifier: (id) => `view-${id}` }).add('icon', source),
  /fragmentIdentifier is only supported in Node\.js builds/,
  'UMD fragment guard'
);

console.log('Package entrypoints verified');
