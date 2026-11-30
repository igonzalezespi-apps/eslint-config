import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const leer = (ruta: string) => JSON.parse(readFileSync(new URL(`../${ruta}`, import.meta.url), 'utf8'));

describe('release-please files', () => {
  it('the manifest version is the package.json version', () => {
    expect(leer('.release-please-manifest.json')['.']).toBe(leer('package.json').version);
  });
});
