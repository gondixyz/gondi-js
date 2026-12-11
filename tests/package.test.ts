import { expect, test } from 'bun:test';

import manifest from '../package.json';

/**
 * npm runs these scripts on every consumer's install, where none of our devDependencies exist.
 *
 * IMPLEMENTATION NOTE: `npm publish` reads the manifest it sends to the registry before it runs
 * `prepack`, and `npm install` runs the scripts the registry lists, so a `prepack` that removes a
 * script from the tarball does not stop it from running
 * (https://docs.npmjs.com/cli/v11/using-npm/scripts#npm-install).
 */
test.each(['preinstall', 'install', 'postinstall'])('the package has no %s script', (script) => {
  expect(manifest.scripts).not.toHaveProperty(script);
});

/**
 * Adding `exports` closes every path it does not list, so the deep imports consumers already use
 * (the frontend's `gondi/dist/src/blockchain`) must stay listed, with their declaration files.
 */
test('the exports map keeps the root, the stream entry and the dist folder', () => {
  expect(manifest.exports['.']).toEqual({
    types: './dist/src/index.d.ts',
    import: './dist/index.mjs',
    default: './dist/index.mjs',
  });
  expect(manifest.exports['./stream']).toEqual({
    types: './dist/src/stream/index.d.ts',
    import: './dist/stream.mjs',
    require: './dist/stream.cjs',
  });
  expect(manifest.exports['./dist/*']).toEqual({ types: './dist/*.d.ts', default: './dist/*' });
});
