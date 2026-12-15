import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFile, readdir } from 'node:fs/promises';
import { canonicalC14nV2SelfState } from '@tiinex/core/integrity/integrity.c14nV2.js';
import { parseScaffoldArtifact } from '@tiinex/core/scaffolds/scaffold.parse.js';
import { projectCompositeScaffoldPlan } from '@tiinex/core/scaffolds/scaffold.compose.js';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=rel=>readFile(path.join(root,rel),'utf8');

test('Cultivate Knowledge is a provider-neutral qualified Session Entry, not a holder assignment',async()=>{
  const text=await read('.topics/.entries/what/knowledge-cultivation/001-cultivate-knowledge-entry.trace.md');
  assert.equal(canonicalC14nV2SelfState(text).state,'verified');
  assert.match(text,/Current Schema: \[tiinex\.entry\.session\.v1\]/);
  assert.match(text,/Canonical Identifier: tiinex\.core\.entry\.cultivate-knowledge\.v1/);
  assert.match(text,/Role Development And Maintenance Process and Workspace Role Root Scaffold/);
  assert.match(text,/connector availability is not authorization/i);
  assert.match(text,/do not merge by label/i);
});
test('Role Development And Maintenance separates root and four independently useful typed positions',async()=>{
  const dir='.topics/.processes/role-development-and-maintenance';
  const files=(await readdir(path.join(root,dir))).filter(f=>f.endsWith('.trace.md'));
  assert.equal(files.length,5);
  for(const file of files) {
    const text=await read(`${dir}/${file}`);
    assert.equal(canonicalC14nV2SelfState(text).state,'verified');
    assert.match(text,file==='001-role-development-and-maintenance.trace.md'?/Current Schema: \[tiinex\.process\.v1\]/:/Current Schema: \[tiinex\.transition\.definition\.v1\]/);
  }
});
test('minimal Role scaffold composes with existing organization roles root without generating a Role',async()=>{
  const dir='.topics/.scaffolds/workspace/capabilities';
  const role=parseScaffoldArtifact(await read(`${dir}/tiinex-workspace-role-scaffold.trace.md`));
  const organization=parseScaffoldArtifact(await read(`${dir}/tiinex-organization-workspace-scaffold.trace.md`));
  assert.equal(role.status,'qualified');assert.equal(role.entries.length,1);assert.equal(role.entries[0].path,'.topics/roles');assert.equal(role.generationBindings.length,0);
  const result=projectCompositeScaffoldPlan({parsedScaffolds:[role,organization],targetBound:true,existingEntries:[{path:'.topics/roles',kind:'directory'}]});
  assert.equal(result.status,'ready',JSON.stringify(result.findings));assert.equal(result.actions.filter(a=>a.path==='.topics/roles').length,1);assert.equal(result.actions.find(a=>a.path==='.topics/roles').action,'preserve');assert.equal(result.mutationPerformed,false);
});


test('cultivation puts recoverable progress at its natural work owner and reviews current knowledge continuously',async()=>{
  const dir='.topics/.processes/knowledge-refinement';
  const identify=await read(`${dir}/001-1-identify-reusable-knowledge-boundaries.trace.md`);
  const materialize=await read(`${dir}/001-2-materialize-knowledge-and-source-basis.trace.md`);
  const review=await read(`${dir}/001-3-review-independent-use-and-consolidation.trace.md`);
  const entry=await read('.topics/.entries/what/knowledge-cultivation/001-cultivate-knowledge-entry.trace.md');
  const mentor=await read('.topics/.entries/what/getting-started/001-1-1-1-1-1-1-1-1-1-1-1-getting-started-evidence-informed-work-selection.trace.md');
  for(const text of [identify,materialize,review,entry,mentor]) assert.equal(canonicalC14nV2SelfState(text).state,'verified');
  assert.match(identify,/existing qualified work area in the owning Workspace/);
  assert.match(identify,/Do not copy knowledge into the work record/);
  assert.match(identify,/do not manufacture one for an atomic completed operation/);
  assert.match(materialize,/revisit any existing owner statements affected by the new knowledge/);
  assert.match(materialize,/Never treat a progress record as an override/);
  assert.match(materialize,/projected apply or reviewed apply after checking actual affected descendants/);
  assert.match(materialize,/--remove <redundant-trace> --keep <retained-owner> --preflight/);
  assert.match(materialize,/revise stale child meaning instead of merely refreshing its integrity/i);
  assert.match(materialize,/without losing intended value is ordinary maintenance, not destructive Reduction/);
  assert.match(review,/A smaller or unchanged Workspace may be the best result/);
  assert.match(review,/Before each meaningful checkpoint, inspect the bounded delta/);
  assert.match(review,/read the resulting owner in isolation/);
  assert.match(entry,/unresolved stale current claim/);
  assert.match(mentor,/supplied source material may warrant knowledge assimilation/);
  assert.match(mentor,/Independently qualify the Target Entry/);
});

test('cultivation positively supports qualified retirement and actual use, without making deletion or phrase checks the goal',async()=>{
 const entry=await read('.topics/.entries/what/knowledge-cultivation/001-cultivate-knowledge-entry.trace.md');
 const review=await read('.topics/.processes/knowledge-refinement/001-3-review-independent-use-and-consolidation.trace.md');
 assert.match(entry,/consolidate preserved value with Maintenance/i);
 assert.match(entry,/when intentional historical loss is justified and qualified, use Reduction with exact recovery/);
 assert.match(entry,/not separate operator goals or obligatory deletions/);
 assert.match(entry,/revise the frontier, do not create a new progress Topic per internal batch/);
 assert.match(entry,/local representative use can establish scoped readiness/);
 assert.match(review,/integrate the change into the current body rather than appending another layer/);
 assert.match(review,/independently of open questions elsewhere, final receiver evaluation, or whether original acquisitions may be retired/);
 assert.match(entry,/unreviewed or unauthorized destructive Reduction/);
 assert.match(review,/derive an answer without preselected expected clauses or answers/);
 assert.match(review,/Phrase-presence checks support fidelity regression only, not use/);
 assert.match(review,/do not infer completion from status or retire unresolved work/);
});

test('large source cultivation keeps coverage current without a permanent duplicate audit or source archive',async()=>{
 const entry=await read('.topics/.entries/what/knowledge-cultivation/001-cultivate-knowledge-entry.trace.md');
 const review=await read('.topics/.processes/knowledge-refinement/001-3-review-independent-use-and-consolidation.trace.md');
 assert.match(entry,/Do not turn finished portions into another exhaustive audit/);
 assert.match(entry,/Retain substantive knowledge and necessary evidence even when larger than the acquisition/);
 assert.match(review,/Coverage accounting happens during materialization, not as a second mandatory clause-by-clause deliverable/);
 assert.match(review,/leaving exact unresolved ranges and next useful work/);
 assert.match(review,/Do not re-review closed ranges unless a concrete changed claim/);
 assert.match(review,/Preserve independently valuable evidence and required dependencies/);
});
