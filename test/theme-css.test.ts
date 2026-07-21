import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const css = readFileSync(join(rootDir, 'theme.css'), 'utf-8');

test('no @import statements', () => {
  assert.ok(!/@import/.test(css));
});

test('no remote or local-file url() references', () => {
  const urlCalls = css.match(/url\(\s*["']?([^)"']+)["']?\s*\)/g) ?? [];
  for (const call of urlCalls) {
    assert.ok(
      /url\(\s*["']?data:/.test(call),
      `url() reference is not a data: URI: ${call.slice(0, 60)}...`,
    );
  }
});

test('no file:// or app://local inside an actual url() call', () => {
  const urlCalls = css.match(/url\([^)]*\)/g) ?? [];
  for (const call of urlCalls) {
    assert.ok(!/file:\/\//.test(call), `url() uses file://: ${call.slice(0, 60)}...`);
    assert.ok(!/app:\/\/local/.test(call), `url() uses app://local: ${call.slice(0, 60)}...`);
  }
});

test('all three backdrop variables have a default value', () => {
  for (const name of ['--rg-backdrop-world', '--rg-backdrop-session', '--rg-backdrop-canvas-card']) {
    assert.match(css, new RegExp(`${name}:\\s*none;`), `${name} has no default declaration`);
  }
});

test('dashboard scoping uses a flexible substring match, not a fixed class name', () => {
  assert.ok(css.includes('[class*="dashboard"]'), 'expected at least one [class*="dashboard"] selector');
  assert.ok(css.includes('[class*="dashboard"][class*="sr"]'), 'expected at least one crimson/session-accent selector');
  assert.ok(!/\.dashboard-wb\b/.test(css), 'a literal .dashboard-wb selector would break custom class names');
  assert.ok(!/\.dashboard-sr\b/.test(css), 'a literal .dashboard-sr selector would break custom class names');
});
