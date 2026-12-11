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
