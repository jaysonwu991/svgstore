'use strict';

var fs = require('node:fs');
var path = require('node:path');
var SVGStore = require('../../lib/cjs/src/index.js');

var sprites = new SVGStore({ fragmentIdentifier: (id) => `view-${id}` })
  .add('unicorn', fs.readFileSync(path.join(__dirname, 'assets/unicorn.svg'), 'utf8'))
  .add('rainbow', fs.readFileSync(path.join(__dirname, 'assets/rainbow.svg'), 'utf8'));

fs.writeFileSync(path.join(__dirname, 'sprites.svg'), sprites.toString());
