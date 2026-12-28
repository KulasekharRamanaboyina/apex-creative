// Windows Smart App Control blocks Tailwind's unsigned native scanner
// (@tailwindcss/oxide-win32-arm64-msvc) on this machine. When it can't load,
// fetch the official WebAssembly build of the same version into
// node_modules/.wasm; postcss.config.js then uses it. It can't be a normal
// dependency: it is marked cpu "wasm32", so npm refuses to install it.
// Does nothing where the native file loads, e.g. on the hosting build.
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const target = fileURLToPath(new URL('../node_modules/.wasm/tailwindcss-oxide', import.meta.url));

if (process.platform !== 'win32') process.exit(0);

try {
  require('@tailwindcss/oxide');
  rmSync(target, { recursive: true, force: true }); // native works: go back to it
  process.exit(0);
} catch {
  // blocked: carry on
}

const oxide = path.dirname(require.resolve('@tailwindcss/oxide'));
const { version } = JSON.parse(readFileSync(path.join(oxide, 'package.json'), 'utf8'));
const installed = path.join(target, 'package', 'package.json');

if (!existsSync(installed) || JSON.parse(readFileSync(installed, 'utf8')).version !== version) {
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
  const run = (command) => execSync(command, { cwd: target, stdio: ['ignore', 'pipe', 'inherit'] }).toString();
  try {
    const file = run(`npm pack @tailwindcss/oxide-wasm32-wasi@${version} --silent`).trim();
    run(`tar -xzf ${file}`);
    rmSync(path.join(target, file));
    console.log(`Tailwind's native file is blocked; using its WebAssembly build (${version})`);
  } catch (error) {
    rmSync(target, { recursive: true, force: true });
    console.error("Could not download Tailwind's WebAssembly build. Check your internet connection and try again.");
    throw error;
  }
}
