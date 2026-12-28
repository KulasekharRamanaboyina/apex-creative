import { existsSync } from 'node:fs'
import path from 'node:path'

// Only present where Windows blocks Tailwind's native file
// (scripts/ensure-wasm-tailwind.mjs). Must be set before the plugin loads.
if (existsSync(path.join(process.cwd(), 'node_modules/.wasm/tailwindcss-oxide/package'))) {
  process.env.NAPI_RS_NATIVE_LIBRARY_PATH = path.join(process.cwd(), 'scripts/tailwind-wasm-scanner.cjs')
}

export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
