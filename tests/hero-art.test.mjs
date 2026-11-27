import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

// The home hero swaps between a light and a dark print of the same scene, so both files must
// exist, be WebP and share the same pixel size. Otherwise the picture jumps when the theme changes.
function webpSize(path) {
  const data = readFileSync(new URL(`../public/${path}`, import.meta.url));
  assert.equal(data.toString('ascii', 0, 4), 'RIFF', `${path} is not a WebP file`);
  assert.equal(data.toString('ascii', 8, 12), 'WEBP', `${path} is not a WebP file`);
  const chunk = data.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') return { width: data.readUInt16LE(26) & 0x3fff, height: data.readUInt16LE(28) & 0x3fff };
  if (chunk === 'VP8L') {
    const bits = data.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (chunk === 'VP8X') return { width: data.readUIntLE(24, 3) + 1, height: data.readUIntLE(27, 3) + 1 };
  assert.fail(`${path} uses an unknown WebP chunk ${chunk}`);
}

test('light and dark hero prints are paired WebP files with the same crop', () => {
  const light = webpSize('hero-gate-light.webp');
  const dark = webpSize('hero-gate-dark.webp');
  assert.deepEqual(dark, light, 'public/hero-gate-dark.webp must match the light print’s width and height');
  assert.ok(light.width >= 1200 && light.width / light.height > 1.5, 'hero prints should be wide landscape images at least 1200 px wide');
});

test('the home hero references both prints', () => {
  const source = readFileSync(new URL('../components/home-parts.tsx', import.meta.url), 'utf8');
  for (const file of ['/hero-gate-light.webp', '/hero-gate-dark.webp']) assert.match(source, new RegExp(`asset\\('${file}'\\)`));
});
