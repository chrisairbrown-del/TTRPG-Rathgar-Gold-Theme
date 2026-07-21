import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(readFileSync(join(rootDir, 'manifest.json'), 'utf-8')) as Record<string, unknown>;

test('manifest.json has all required theme fields', () => {
  for (const field of ['name', 'version', 'minAppVersion', 'author']) {
    assert.ok(field in manifest, `missing required field: ${field}`);
  }
});

test('version follows x.y.z semver format', () => {
  assert.match(manifest.version as string, /^\d+\.\d+\.\d+$/);
});

test('name does not contain a restricted word', () => {
  const name = (manifest.name as string).toLowerCase();
  for (const banned of ['theme', 'plugin', 'obsidian']) {
    assert.ok(!name.includes(banned), `name contains restricted word: ${banned}`);
  }
});

test('fundingUrl and authorUrl are present', () => {
  assert.equal(manifest.fundingUrl, 'https://www.buymeacoffee.com/valleytheknight');
  assert.equal(manifest.authorUrl, 'https://github.com/chrisairbrown-del');
});
