// Stand-in for @tailwindcss/oxide backed by its WebAssembly build (see
// ensure-wasm-tailwind.mjs). The WebAssembly scanner can read class names but
// can't walk Windows folders, so the files in src/ are listed and read here.
const fs = require('node:fs');
const path = require('node:path');
const wasm = require('../node_modules/.wasm/tailwindcss-oxide/package/tailwindcss-oxide.wasi.cjs');

const SRC = path.join(__dirname, '..', 'src');
const isSource = (name) => /\.(tsx?|jsx?|mdx?|html)$/.test(name);

const listFiles = () =>
  fs
    .readdirSync(SRC, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && isSource(entry.name))
    .map((entry) => path.join(entry.parentPath, entry.name));

class Scanner {
  constructor() {
    this.inner = new wasm.Scanner({});
  }
  get files() {
    return listFiles();
  }
  get scannedFiles() {
    return listFiles();
  }
  // Lets the dev server notice new files, not just edits
  get globs() {
    return [{ base: SRC, pattern: '**/*.{ts,tsx,js,jsx,md,mdx,html}' }];
  }
  get normalizedSources() {
    return this.globs;
  }
  scan() {
    return this.inner.scanFiles(
      listFiles().map((file) => ({ content: fs.readFileSync(file, 'utf8'), extension: path.extname(file).slice(1) })),
    );
  }
  scanFiles(input) {
    return this.inner.scanFiles(input);
  }
  getCandidatesWithPositions(input) {
    return this.inner.getCandidatesWithPositions(input);
  }
}

module.exports = { ...wasm, Scanner };
