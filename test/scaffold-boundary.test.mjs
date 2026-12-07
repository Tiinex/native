import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { canonicalC14nV2SelfState } from '@tiinex/core/integrity/integrity.c14nV2.js';

const root = fileURLToPath(new URL('../.topics/.scaffolds/', import.meta.url));
const requiredHandles = new Set([
  'tiinex.native.workspace-base.v1',
  'tiinex.native.workspace-work.v1',
  'tiinex.native.workspace-entry.v1',
  'tiinex.native.workspace-process.v1',
  'tiinex.native.workspace-role.v1',
  'tiinex.native.workspace-reduction.v1',
  'tiinex.native.workspace-schema-authority.v1',
  'tiinex.native.workspace-organization.v1',
  'tiinex.native.repository-software-package.v1'
]);

async function traceFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const target = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await traceFiles(target));
    else if (entry.name.endsWith('.trace.md')) out.push(target);
  }
  return out.sort();
}

test('first-party Scaffold catalog ships only exact self-qualified Tiinex Scaffold material', async () => {
  const files = await traceFiles(root);
  const observed = new Set();
  for (const file of files) {
    const markdown = await readFile(file, 'utf8');
    assert.match(markdown, /Current Schema: \[tiinex\.scaffold\.v1\]\(https:\/\/github\.com\/Tiinex\/docs\/blob\/[0-9a-f]{40}\/.topics\/.schemas\/scaffold\/tiinex\.scaffold\.v1\.schema\.md\)/);
    assert.doesNotMatch(markdown, /^- Parent$/m, 'catalog scaffolds are independent roots; Parent is not catalog order');
    const handle = markdown.match(/^- Scaffold Handle:\s*(\S+)\s*$/m)?.[1];
    assert.ok(handle, `missing Scaffold Handle in ${file}`);
    assert.equal(observed.has(handle), false, `duplicate Scaffold Handle ${handle}`);
    observed.add(handle);
    assert.equal(canonicalC14nV2SelfState(markdown).state, 'verified', `unqualified self-integrity ${handle}`);
  }
  for (const handle of requiredHandles) assert.equal(observed.has(handle), true, `required Scaffold Handle missing: ${handle}`);
});

test('canonical Workspace base remains minimal and versioned as the first stable contract', async () => {
  const markdown = await readFile(path.join(root, 'workspace/tiinex-workspace-base-scaffold.trace.md'), 'utf8');
  assert.match(markdown, /^- Scaffold Handle: tiinex\.native\.workspace-base\.v1$/m);
  assert.match(markdown, /^- Version: 1$/m);
  assert.match(markdown, /^  - Path: \.topics$/m);
  assert.match(markdown, /^  - Path: \.topics\/.workspaces$/m);
  assert.doesNotMatch(markdown, /^  - Path: \.topics\/(?:work|processes|reductions)$/m);
});


test('process scaffold encodes typed Process topology best practice', async () => {
  const scaffold = await readFile(path.join(root, 'workspace/capabilities/tiinex-workspace-process-scaffold.trace.md'), 'utf8');
  assert.match(scaffold, /Root Type: use `tiinex\.process\.v1`/);
  assert.doesNotMatch(scaffold, /Root Type: use `tiinex\.topic\.v1`/);
  assert.match(scaffold, /Historical Topic-based roots remain readable/);
  assert.match(scaffold, /genuinely atomic Process may remain one Process artifact/);
  assert.match(scaffold, /Executable Position Type: durable independently followable Process positions use `tiinex\.transition\.definition\.v1`/);
  assert.match(scaffold, /use `tiinex\.relation\.v1` only when the relation instance itself deserves artifact ownership/);
  assert.match(scaffold, /Authoring Fail-Closed:/);
});
