// Windows Smart App Control blocks Next's unsigned native compiler
// (@next/swc-win32-arm64-msvc) on this machine, so Next falls back to the
// WebAssembly build. Next looks for that build in node_modules/next/wasm and
// tries to download it there, which fails offline or leaves an empty folder.
// Copy the installed @next/swc-wasm-nodejs package into place instead.
import { cpSync, existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);

let source;
try {
  source = path.dirname(require.resolve('@next/swc-wasm-nodejs/package.json'));
} catch {
  process.exit(0); // not installed: nothing to do
}

const nextDir = path.dirname(require.resolve('next/package.json'));
const target = path.join(nextDir, 'wasm', '@next', 'swc-wasm-nodejs');

if (!existsSync(path.join(target, 'wasm.js')) || readdirSync(target).length === 0) {
  cpSync(source, target, { recursive: true });
  console.log('Copied @next/swc-wasm-nodejs into next/wasm');
}
