import assert from 'node:assert/strict';
import test from 'node:test';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const cli = require.resolve('@tiinex/core/portable-entry');
const nativeRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const entryPath = '.topics/.entries/resume-entry.trace.md';
const run = args => {
  const result = spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8', env: { ...process.env, TIINEX_CONTENT_ROOTS: nativeRoot }, timeout: 60000, maxBuffer: 8 * 1024 * 1024 });
  assert.equal(result.status, 0, `${result.stderr}\n${result.stdout}`);
  return JSON.parse(result.stdout);
};

test('Resume discovers exact qualified conversation continuity without establishing Handoff authority', () => {
  const catalog = run(['catalog', '--json', '--query', 'Resume']);
  assert.equal(catalog.status, 'ready');
  const entry = catalog.entries.entries.find(item => item.canonicalIdentifier === 'tiinex.core.entry.resume.v1');
  assert.equal(entry.readQualified, true);
  assert.equal(entry.artifactPath, entryPath);
  const read = run(['read-content', '--source', '@tiinex/native', '--path', entryPath, '--json']);
  assert.equal(read.status, 'ready');
  assert.equal(read.sha256, createHash('sha256').update(read.content).digest('hex'));
  assert.match(read.content, /If carried Workspaces contain `\.topics\/conversations\/`/);
  assert.match(read.content, /Start with the shared Discovery feed/);
  assert.match(read.content, /especially when no formal Handoff was supplied/);
  assert.match(read.content, /do not read unrelated Conversations/);
  assert.match(read.content, /Does Not Establish: a Handoff Continue From route, recipient authority/);
});
