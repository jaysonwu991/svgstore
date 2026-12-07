import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

const entry = fileURLToPath(new URL('./src/index.ts', import.meta.url));

export default defineConfig(({ mode }) => {
  const isUmd = mode === 'umd';

  return {
    build: {
      emptyOutDir: !isUmd,
      lib: {
        entry,
        formats: isUmd ? ['umd'] : ['cjs', 'es'],
        name: 'SVGStore',
        fileName: (format) => {
          if (format === 'cjs') return 'cjs/src/index.js';
          if (format === 'es') return 'esm/src/index.mjs';
          return 'umd/src/index.js';
        },
      },
      minify: true,
      outDir: 'lib',
      rollupOptions: {
        external: isUmd ? [] : ['@resvg/resvg-js', 'cheerio'],
      },
      sourcemap: true,
    },
    resolve: {
      alias: isUmd
        ? {
            '@resvg/resvg-js': fileURLToPath(new URL('./src/resvg-umd-stub.ts', import.meta.url)),
          }
        : undefined,
    },
    test: {
      coverage: {
        provider: 'v8',
        include: ['src/**/*.ts'],
        exclude: ['src/resvg-umd-stub.ts', 'src/types.ts'],
        thresholds: {
          branches: 95,
          functions: 100,
          lines: 100,
          statements: 100,
        },
      },
    },
  };
});
