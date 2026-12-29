import { build } from 'esbuild';
import { writeFileSync } from 'fs';

import packageJson from './package.json' with { type: 'json' };

const metafile = !!process.env.METAFILE;

const shared = {
  allowOverwrite: true,
  sourcemap: 'both',
  bundle: true,
  minify: true,
  keepNames: true,
  platform: 'node',
  target: ['esnext'],
  metafile,
  tsconfig: './tsconfig.json',
  loader: { '.graphql': 'text', '.gql': 'text' },
  external: [
    ...Object.keys(packageJson.peerDependencies || {}),
    ...Object.keys(packageJson.devDependencies),
    ...Object.keys(packageJson.dependencies || {}),
  ],
};

const result = await build({
  ...shared,
  entryPoints: ['src/index.ts'],
  format: 'esm',
  splitting: true,
  outdir: './dist',
  outExtension: { '.js': '.mjs' },
});

await Promise.all(
  ['esm', 'cjs'].map((format) =>
    build({
      ...shared,
      entryPoints: ['src/stream/index.ts'],
      format,
      outfile: `./dist/stream.${format === 'esm' ? 'mjs' : 'cjs'}`,
    }),
  ),
);

if (metafile) writeFileSync('meta.json', JSON.stringify(result.metafile));
