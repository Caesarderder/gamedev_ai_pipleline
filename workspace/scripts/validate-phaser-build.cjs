const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const requiredFiles = [
  'phaser/index.html',
  'phaser/phaser.min.js',
  'phaser/content.js',
  'phaser/simulation.js',
  'phaser/game.js'
];

for (const file of requiredFiles) {
  const fullPath = path.join(root, file);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing required prototype file: ${file}`);
  }
}

const html = fs.readFileSync(path.join(root, 'phaser/index.html'), 'utf8');
for (const script of ['phaser.min.js', 'content.js', 'simulation.js', 'game.js']) {
  if (!html.includes(`<script src="${script}"></script>`)) {
    throw new Error(`index.html does not load ${script}`);
  }
}

for (const file of ['phaser/content.js', 'phaser/simulation.js', 'phaser/game.js']) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  new vm.Script(source, { filename: file });
}

console.log('Phaser prototype build validation passed.');
