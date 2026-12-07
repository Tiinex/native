import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { decodeZipBufferEntries } from '@tiinex/core/adapters/archive/archive.adapter.js';
import { canonicalC14nV2SelfState } from '@tiinex/core/integrity/integrity.c14nV2.js';

const nativeRoot = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);
const cli = require.resolve('@tiinex/core/portable-entry');
const nativeSource = '@tiinex/native';
const entryId = 'tiinex.core.entry.cultivate-knowledge.v1';
const entryPath = '.topics/.entries/what/knowledge-cultivation/001-cultivate-knowledge-entry.trace.md';
const processDir = '.topics/.processes/knowledge-refinement';
const processPath = `${processDir}/001-knowledge-refinement-and-reuse.trace.md`;
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
function run(args, entry = cli, contentRoots = nativeRoot) {
  const result = spawnSync(process.execPath, [entry, ...args], { encoding: 'utf8', env: { ...process.env, TIINEX_CONTENT_ROOTS: contentRoots }, timeout: 60000, maxBuffer: 8 * 1024 * 1024 });
  assert.equal(result.status, 0, `${args.join(' ')}\n${result.stderr}\n${result.stdout}`);
  return JSON.parse(result.stdout);
}

test('Cultivate Knowledge resolves its reusable refinement method and separately addressable positions through the qualified catalog', async () => {
  const catalog = run(['catalog', '--json', '--query', 'knowledge']);
  assert.equal(catalog.status, 'ready');
  const entry = catalog.entries.entries.find(item => item.canonicalIdentifier === entryId);
  assert.equal(entry.readQualified, true);
  assert.equal(entry.artifactPath, entryPath);
  const ref = entry.groundingMaterial.find(item => item.name === 'Knowledge refinement method');
  assert.equal(ref.requiredForEntryGrounding, true);
  const relative = /\]\(([^)]+)\)$/.exec(ref.reference)[1];
  assert.equal(path.posix.normalize(path.posix.join(path.posix.dirname(entryPath), relative)), processPath);
  const compact = run(['catalog','--brief','--json','--query',processDir]);
  const root = compact.processes.processes.find(item => item.artifactPath === processPath);
  assert.equal(root.schemaId, 'tiinex.process.v1');
  const positions = compact.processes.relatedMatches.filter(item => item.artifactPath.startsWith(`${processDir}/`));
  assert.equal(positions.length,3);
  const expectedPaths=[processPath,...positions.map(item=>item.artifactPath)].sort();
  const groundedPaths=entry.groundingMaterial.map(item=>{
    assert.equal(item.requiredForEntryGrounding,true);
    return path.posix.normalize(path.posix.join(path.posix.dirname(entryPath),/\]\(([^)]+)\)$/.exec(item.reference)[1]));
  }).sort();
  assert.deepEqual(groundedPaths,expectedPaths,'all exact method positions are discoverable before first modelling');
  for (const item of [root, ...positions]) {
    const result = run(['read-content', '--source', nativeSource, '--path', item.artifactPath]);
    assert.equal(result.status, 'ready');
    assert.equal(result.sha256, item.sha256);
    assert.equal(canonicalC14nV2SelfState(result.content).state, 'verified');
    assert.match(result.content, item === root ? /Current Schema: \[tiinex\.process\.v1\]/ : /Current Schema: \[tiinex\.transition\.definition\.v1\]/);
  }
  // No semantic evaluation is inferred from this mechanical catalog test.
});

// A deterministic authored fixture, not an LLM or a prescribed domain ontology.
// Contrasts textual instructions and a structured observation with image-based acquisition.
// The original source is outside the Workspace: the useful information and exact
// excerpts are carried, rather than a new raw file plus an index.
test('connected and independently useful knowledge recovers from a carrier without the original source bundle', async t => {
  const tmp = await mkdtemp(path.join(tmpdir(), 'tiinex-refinement-'));
  t.after(() => rm(tmp, { recursive: true, force: true }));
  const root = path.join(tmp, 'temporary-directory-not-workspace-identity');
  const source = 'Fictional bench handbook B\nReference fluid: 18–22 °C inclusive. Outside range: wait and recheck.\nRecord two readings 30 seconds apart. A difference greater than 0.4 units requires remeasurement.\n';
  const observation = 'sample,first,second\nA,3.2,3.5\n';
  const archivePolicy = 'Fictional archive policy A: the reading-room access window is 09:00 to 12:00. No connection to the measurement procedure is specified.';
  const sourceDir = path.join(tmp, 'originals');
  await mkdir(sourceDir);
  await writeFile(path.join(sourceDir, 'handbook.txt'), source);
  await writeFile(path.join(sourceDir, 'observations.csv'), observation);
  await writeFile(path.join(sourceDir, 'archive-policy.txt'), archivePolicy);
  const init = run(['init-workspace',root,'--workspace-id','bench-lab','--title','Bench Lab','--authors','Fixture']);
  assert.equal(init.status,'ready');
  const plan = run(['plan-scaffold','--root',root,'--handles','tiinex.native.workspace-base.v1,tiinex.native.workspace-process.v1']);
  assert.equal(plan.status,'ready');
  assert.equal(plan.mutationPerformed,false);
  for (const action of plan.actions.filter(item=>item.action==='create-directory')) {
    assert.equal(action.entryKind,'directory');
    await mkdir(path.join(root,action.path),{recursive:true});
  }
  const artifacts = [];
  async function author(schema, coordinate, body, parent) {
    const file = path.join(tmp, `body-${artifacts.length}.md`);
    await writeFile(file,body);
    const args = ['author',root,'--schema',schema,'--path',coordinate,'--body',file,'--authors','Fixture',...(parent?['--parent',parent]:['--no-parent'])];
    const preflight=run([...args,'--preflight']);
    assert.equal(preflight.status,'qualified-preflight');
    assert.equal(preflight.artifact.parentPath,parent||'');
    const result=run(args);
    assert.equal(result.status,'qualified');
    assert.equal(result.artifact.parentPath,parent||'');
    artifacts.push(coordinate);
  }
  const domain='.topics/bench/001-bench-measurement.trace.md';
  const envelope='.topics/bench/001-1-temperature-envelope.trace.md';
  const evidence='.topics/bench/001-1-1-source-temperature-evidence.trace.md';
  const procedure='.topics/processes/repeat-reading/001-repeat-reading.trace.md';
  const sampleEvidence='.topics/processes/repeat-reading/001-1-sample-a-evidence.trace.md';
  const independent='.topics/archive/001-reading-room-access.trace.md';
  await author('tiinex.topic.v1',domain,'# Bench measurement\n\nFictional handbook B describes reference fluid conditions and repeat-reading guidance. These are source statements, not qualified real-world operating authority.\n');
  await author('tiinex.topic.v1',envelope,`# Reference fluid temperature envelope\n\nHandbook B states that the permitted example fluid range is 18–22 °C inclusive. Outside this range, wait and recheck. This is a fictional source assertion, not a verified instrument limitation.\n\nSee [temperature source evidence](001-1-1-source-temperature-evidence.trace.md).\n`,domain);
  await author('tiinex.evidence.v1',evidence,`# Temperature condition source excerpt

## Supported Claim Or Question

- Supported Claim Or Question: What temperature condition does handbook B specify?
- Evidence Role: Direct textual source excerpt, not independent validation.

## Provenance

- Known Source: Synthetic handbook.txt, revision B, SHA-256 ${sha(source)}.
- Preservation Basis: Exact relevant line retained below; original source remains outside this carrier.
- Provenance Limits: Fictional text fixture; no real instrument or publisher.

## Evidence Material

- condition
  - Material: Reference fluid: 18–22 °C inclusive. Outside range: wait and recheck.
  - Material Kind: Exact source line.
  - Description: The condition and its exception behavior as written.

## Preservation And Fidelity

- Preservation State: Relevant line retained verbatim; source identified by exact digest.
- Fidelity Notes: Other lines are outside this evidence's bounded claim.
- Known Losses: Not a complete original file or validated operating specification.

## Interpretation Limits

- Does Not Prove: Actual temperature limits or application behavior.
- Must Not Be Treated As: Authority to operate equipment.
- Not Yet Used As: A real acceptance or safety decision.
`,envelope);
  await author('tiinex.process.v1',procedure,`# Repeat reading

## Process Identity

- Name: Repeat Reading
- Version: 1
- Canonical Identifier: example.process.repeat-reading.v1
- Human Label: Repeat Reading

## Purpose And Scope

- Purpose: Represent the fictional handbook's repeat-reading guidance and its threshold. Source: synthetic handbook.txt, revision B, SHA-256 ${sha(source)}; exact relevant line: Record two readings 30 seconds apart. A difference greater than 0.4 units requires remeasurement.
- Semantic Boundary: Source-derived procedure, not execution or actual equipment instruction.
- Intended Domains: Fixture only.
- Not Intended For: Certification or real instrument operation.

## Applicability And Conditions

- Applicability Meaning: The example applies after [temperature envelope](../../bench/001-1-temperature-envelope.trace.md) is in range.
- Unknown Meaning: No independent verification of the handbook or observations.

## Process Topology

- Topology Meaning: Atomic example: record two readings 30 seconds apart. If their difference is greater than 0.4 units, remeasure; otherwise the example does not require remeasurement under that rule.
- Entry Meaning: Example input is a pair of readings taken at the stated interval.
- Outcome Meaning: A pair of readings and the threshold comparison, with timing and applicability separately established.
- Transition Family: repeat-reading

## Interpretation Limits

- Does Not Prove: Actual execution, timing, instrument safety or acceptance.
- Must Not Be Inferred: Authority or completion from this representation.
- Execution Boundary: No actual instrument or execution here.
`,domain);
  await author('tiinex.evidence.v1',sampleEvidence,`# Recorded sample A reading difference

## Supported Claim Or Question

- Supported Claim Or Question: Does sample A's recorded difference exceed the handbook's 0.4-unit example threshold?
- Evidence Role: Structured source excerpt and arithmetic; no execution or acceptance proof.

## Provenance

- Known Source: Synthetic observations.csv SHA-256 ${sha(observation)}.
- Preservation Basis: Exact header and row retained below.
- Provenance Limits: No real instrument, timing or operator record.

## Evidence Material

- sample-a
  - Material: Header sample,first,second; row A,3.2,3.5. The difference is 0.3 and does not exceed 0.4.
  - Material Kind: Exact CSV header and row, with derived numeric comparison.
  - Description: The CSV does not record timing, so actual procedure compliance is unknown.

## Preservation And Fidelity

- Preservation State: Relevant text values retained; original remains outside carrier.
- Fidelity Notes: Numeric comparison derived from recorded values, not live verification.
- Known Losses: No timing or actual operating conditions available.

## Interpretation Limits

- Does Not Prove: Actual execution, timing, instrument safety or acceptance.
- Must Not Be Treated As: An approved measurement result.
- Not Yet Used As: A real acceptance or safety decision.
`,procedure);
  // A genuinely independent subject must not inherit the last authored
  // Evidence merely because it was created next. The default remains valid
  // for ordinary continuations; explicit semantic choice is tested here.
  const independentBody=`# Reading-room access

${archivePolicy}

Source: archive-policy.txt, SHA-256 ${sha(archivePolicy)}. Fixture only; no actual access authority.
`;
  const draft=path.join(tmp,'independent-body.md');
  await writeFile(draft,independentBody);
  const implicit=run(['author',root,'--schema','tiinex.topic.v1','--path',independent,'--body',draft,'--authors','Fixture','--preflight']);
  assert.equal(implicit.status,'qualified-preflight');
  assert.equal(implicit.artifact.parentPath,sampleEvidence,'chronological default is not the independent semantic root');
  await author('tiinex.topic.v1',independent,independentBody);
  const output=path.join(tmp,'out');
  await mkdir(output);
  const manufactured=run(['handoff',root,'--carrier-mode','workspace','--workspace-id','bench-lab','--workspace-target','.topics/.workspaces/bench-lab.workspace.md','--new-root','--output-dir',output,'--full']);
  assert.equal(manufactured.status,'ready');
  const carrier=manufactured.primaryOutput?.path || manufactured.primaryOutput?.outputPath || manufactured.output?.path;
  assert.ok(carrier,JSON.stringify(manufactured.primaryOutput));
  // Withhold the temporary raw inputs; no deletion of a user's source is implied.
  await rm(sourceDir,{recursive:true});
  // Verify exact shipped bootstrap, then consume with that runtime and no
  // active checkout content roots. Outer inventory is a test-only verification.
  const outer = await decodeZipBufferEntries(await readFile(carrier));
  assert.equal(outer.errors.length,0);
  const descriptor = outer.entries.find(item=>item.path==='001-2-bootstrap.trace.md');
  const payload = outer.entries.find(item=>item.path==='001-2-bootstrap.zip');
  assert.ok(descriptor.content.includes(sha(payload.bytes)));
  assert.ok(descriptor.content.includes(String(payload.bytes.byteLength)));
  const bootstrap = await decodeZipBufferEntries(payload.bytes);
  assert.equal(bootstrap.errors.length,0);
  const extracted = path.join(tmp,'recovered');
  for (const item of bootstrap.entries) {
    const target=path.join(extracted,item.path);
    await mkdir(path.dirname(target),{recursive:true});
    await writeFile(target,item.bytes);
  }
  const recoveredCli=path.join(extracted,'tiinex.bootstrap','runtime','tools','tiinex-portable.mjs');
  const recover = args => run(args,recoveredCli,'');
  const oriented=recover(['orient',carrier,'--full']);
  assert.equal(oriented.status,'ready');
  assert.equal(oriented.workspaces.length,1);
  assert.equal(oriented.workspaces[0].workspaceId,'bench-lab');
  const archive = outer.entries.find(item=>item.path===oriented.workspaces[0].archivePath);
  assert.equal(sha(archive.bytes),oriented.workspaces[0].archiveSha256);
  const members=await decodeZipBufferEntries(archive.bytes);
  assert.equal(members.errors.length,0);
  assert.deepEqual(members.entries.map(item=>item.path).sort(),[...artifacts,'.topics/.workspaces/bench-lab.workspace.md'].sort());
  const recovered={};
  for (const coordinate of artifacts) {
    const result=recover(['discover-carrier-frontier',carrier,'--focus',`bench-lab/${coordinate}`,'--read-content','--brief']);
    assert.equal(result.status,'ready');
    assert.equal(result.sourceRead.sha256,sha(await readFile(path.join(root,coordinate))));
    recovered[coordinate]=result.sourceRead.content;
  }
  assert.match(recovered[envelope],/18–22 °C inclusive/);
  assert.match(recovered[evidence],new RegExp(sha(source)));
  assert.match(recovered[procedure],/30 seconds apart/);
  assert.match(recovered[procedure],/greater than 0\.4 units/);
  assert.match(recovered[sampleEvidence],/timing, so actual procedure compliance is unknown/);
  assert.match(recovered[sampleEvidence],/A,3\.2,3\.5/);
  assert.match(recovered[sampleEvidence],new RegExp(sha(observation)));
  assert.doesNotMatch(JSON.stringify(oriented.workspaces),/originals\/|handbook\.txt|observations\.csv|archive-policy\.txt/);
  // Use only the delivered runtime and focused discovery to traverse a
  // meaningful root and one child. Body references remain separately
  // navigable, not synthetic typed edges or extra Parents.
  const focus=coordinate=>recover(['discover-carrier-frontier',carrier,'--focus',`bench-lab/${coordinate}`,'--read-content','--depth','1','--brief']);
  const domainFocus=focus(domain);
  const key=coordinate=>`bench-lab::bench-lab/${coordinate}`;
  const rootEdges=domainFocus.focus.edges.filter(edge=>edge.kind==='parent');
  assert.deepEqual(rootEdges.map(edge=>edge.to).sort(),[key(envelope),key(procedure)].sort());
  assert.ok(rootEdges.every(edge=>edge.from===key(domain)&&edge.resolution.state==='resolved'));
  assert.equal(domainFocus.focus.parentIntegrityFindings.length,0);
  assert.ok(!domainFocus.focus.nodes.some(node=>node.id===key(independent)));
  const independentFocus=focus(independent);
  assert.equal(independentFocus.focus.summary.parent,0);
  assert.equal(independentFocus.focus.nodes.length,1);
  assert.match(independentFocus.sourceRead.content,/09:00 to 12:00/);
  const procFocus=focus(procedure);
  assert.equal(procFocus.focus.parentIntegrityFindings.length,0);
  assert.ok(procFocus.focus.edges.some(edge=>edge.kind==='parent'&&edge.from===key(domain)&&edge.to===key(procedure)));
  const link=/\[temperature envelope\]\(([^)]+)\)/.exec(procFocus.sourceRead.content)[1];
  const target=path.posix.normalize(path.posix.join(path.posix.dirname(procedure),link));
  assert.equal(target,envelope);
  const temperature=focus(target);
  assert.match(temperature.sourceRead.content,/18–22 °C inclusive/);
  const evidenceLink=/\[temperature source evidence\]\(([^)]+)\)/.exec(temperature.sourceRead.content)[1];
  assert.equal(path.posix.normalize(path.posix.join(path.posix.dirname(envelope),evidenceLink)),evidence);
  assert.match(focus(evidence).sourceRead.content,/Exact source line/);
  assert.equal(procFocus.focus.edges.filter(edge=>edge.to===key(envelope)).length,0,'body link is not a typed edge');
});

// Deliberate authored contrast, not an automatic semantic or privacy classifier.
// A mailbox export, contacts, and visual design source share one subject. The
// useful facts travel once, irrelevant private-like data never travels, and a
// small visual derivative travels only for a stated exact graphical use.
test('scoped cultivation carries usable knowledge and only a justified visual derivative, not newly acquired raw exports', async t => {
  const tmp=await mkdtemp(path.join(tmpdir(),'tiinex-minimized-cultivation-'));
  t.after(()=>rm(tmp,{recursive:true,force:true}));
  const root=path.join(tmp,'working-copy');
  const inputs=path.join(tmp,'new-acquisitions');
  await mkdir(inputs);
  const mail='Record M01, 2026-04-04: The North room booking is confirmed for 10:00–11:30 on 2026-04-12. Facilities desk owns room access.\nRecord M02: unrelated personal note PRIVATE-MAIL-FIXTURE-ONLY.\n';
  const contacts='record,role,private-contact\nC01,Facilities desk,private-contact-fixture@example.invalid\nC02,Unrelated contact,PRIVATE-CONTACT-FIXTURE-ONLY\n';
  const update='Record N01, 2026-04-05: Repeats confirmed North room booking 10:00–11:30 on 2026-04-12. Layout: entry on west; clear path to east-facing display; 90 cm minimum aisle. Retain the printable display alignment mark.\n';
  const sourceGraphic='<svg xmlns="http://www.w3.org/2000/svg" width="220" height="100" viewBox="0 0 220 100"><g id="mark"><path d="M10 10 H70 V70 H10 Z M10 10 L70 70" fill="none" stroke="black" stroke-width="2"/></g><text x="100" y="30">PRIVATE-DIAGRAM-FIXTURE-ONLY</text></svg>\n';
  const derivative='<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><title>Display alignment mark</title><desc>Black square from 10,10 to 70,70 with diagonal from top left to bottom right; two-unit stroke.</desc><path d="M10 10 H70 V70 H10 Z M10 10 L70 70" fill="none" stroke="black" stroke-width="2"/></svg>\n';
  const originals={'messages.txt':mail,'contacts.csv':contacts,'layout.txt':update,'layout.svg':sourceGraphic};
  for(const [name,value] of Object.entries(originals)) await writeFile(path.join(inputs,name),value);
  assert.equal(run(['init-workspace',root,'--workspace-id','north-room-setup','--title','North Room Setup','--authors','Fixture']).status,'ready');
  const artifacts=[];
  async function author(schema,coordinate,body,parent){
    const bodyPath=path.join(tmp,`minimized-body-${artifacts.length}.md`);
    await writeFile(bodyPath,body);
    const args=['author',root,'--schema',schema,'--path',coordinate,'--body',bodyPath,'--authors','Fixture',...(parent?['--parent',parent]:['--no-parent'])];
    const pre=run([...args,'--preflight']);
    assert.equal(pre.status,'qualified-preflight');
    assert.equal(pre.artifact.parentPath,parent||'');
    const result=run(args);
    assert.equal(result.status,'qualified');
    artifacts.push(coordinate);
  }
  const domain='.topics/room/001-north-room-setup.trace.md';
  const booking='.topics/room/001-1-confirmed-booking.trace.md';
  const layout='.topics/room/001-2-accessible-layout.trace.md';
  const mark='.topics/room/001-2-1-display-alignment-mark-evidence.trace.md';
  const asset='assets/display-alignment-mark.svg';
  await author('tiinex.topic.v1',domain,'# North room setup\n\n## Current Read\n\nThe bounded fictional subject is the room booking and physical setup. Facilities desk is identified by its source-stated responsibility, not by private contact details or a Tiinex assignment. Booking and layout are distinct maintained subjects.\n\n## Design Direction\n\nMaintain the current confirmed booking and setup conditions in their separate branches.\n');
  await author('tiinex.topic.v1',booking,`# Confirmed booking\n\n## Current Read\n\nThe North room booking is confirmed for 10:00–11:30 on 2026-04-12. Facilities desk owns room access. This is a source statement, not an independently verified reservation or assignment.\n\nSource basis: fictional messages record M01, dated 2026-04-04, corroborated by layout record N01, dated 2026-04-05; contact record C01 supports the role label only. Acquisition files remain outside this carrier. No unrelated message or contact record is needed for use.\n\n## Design Direction\n\nReconcile a later booking update with this one subject; do not create another booking merely because the same fact appears in another source.\n`,domain);
  await author('tiinex.topic.v1',layout,`# Accessible layout\n\n## Current Read\n\nFor the [confirmed booking](001-1-confirmed-booking.trace.md), enter from the west, keep a clear path to the east-facing display and keep the aisle at least 90 cm wide. This is the illustrated source requirement, not a verified accessibility standard.\n\nThe display alignment mark is a square with corners (10,10), (70,10), (70,70), (10,70), and a diagonal from top left to bottom right; black two-unit stroke, no fill. See [alignment evidence](001-2-1-display-alignment-mark-evidence.trace.md) if the exact printable vector representation is needed. The description provides the geometry without seeing the source image.\n\nSource basis: fictional layout record N01, dated 2026-04-05; layout.svg mark group only. Original acquisition files are not included.\n\n## Design Direction\n\nKeep path requirements distinct from the example graphic; no claim that the room has been inspected.\n`,domain);
  await mkdir(path.join(root,'assets'));
  await writeFile(path.join(root,asset),derivative);
  await author('tiinex.evidence.v1',mark,`# Display alignment mark evidence

## Supported Claim Or Question

- Supported Claim Or Question: What exact printable alignment mark is shown in the fictional layout source?
- Evidence Role: Reduced vector derivative supporting exact graphical reuse, not room inspection.

## Provenance

- Known Source: Synthetic layout.svg, SHA-256 ${sha(sourceGraphic)}, group mark.
- Preservation Basis: Only the path and its stroke are retained in a bounded vector canvas with textual title and description.
- Provenance Limits: Original surrounding panel and unrelated text are excluded; source not recoverable from the derivative alone.

## Evidence Material

- alignment-mark
  - Material: [Printable reduced vector](../../${asset})
  - Material Kind: Reduced SVG derivative, SHA-256 ${sha(derivative)}.
  - Description: Preserves exact path geometry and stroke. Included for printing the actual vector mark rather than requiring a receiver to redraw it.

## Preservation And Fidelity

- Preservation State: Bounded derivative retained; original acquisition unchanged outside the carrier.
- Fidelity Notes: Original viewBox cropped to 80 by 80; mark coordinates unchanged; added textual title and description.
- Known Losses: Surrounding panel and its text omitted; derivative is not byte-identical to source.

## Interpretation Limits

- Does Not Prove: Actual placement, physical scale, room safety or acceptance.
- Must Not Be Treated As: A complete source export or independent verification.
- Not Yet Used As: A real installation or inspection result.
`,layout);
  const out=path.join(tmp,'out');await mkdir(out);
  const manufactured=run(['handoff',root,'--carrier-mode','workspace','--workspace-id','north-room-setup','--workspace-target','.topics/.workspaces/north-room-setup.workspace.md','--new-root','--output-dir',out,'--full']);
  assert.equal(manufactured.status,'ready');
  const carrier=manufactured.primaryOutput.path;
  const outer=await decodeZipBufferEntries(await readFile(carrier));assert.equal(outer.errors.length,0);
  const descriptor=outer.entries.find(item=>item.path==='001-2-bootstrap.trace.md');
  const payload=outer.entries.find(item=>item.path==='001-2-bootstrap.zip');
  assert.ok(descriptor.content.includes(sha(payload.bytes)));
  assert.ok(descriptor.content.includes(String(payload.bytes.byteLength)));
  const boot=await decodeZipBufferEntries(payload.bytes);assert.equal(boot.errors.length,0);
  const extract=path.join(tmp,'receiver');
  for(const item of boot.entries){const dest=path.join(extract,item.path);await mkdir(path.dirname(dest),{recursive:true});await writeFile(dest,item.bytes);}
  // Check no original source bytes changed before making them unavailable to the receiver.
  for(const [name,value] of Object.entries(originals)) assert.equal(await readFile(path.join(inputs,name),'utf8'),value);
  await rm(inputs,{recursive:true});
  const recover=args=>run(args,path.join(extract,'tiinex.bootstrap','runtime','tools','tiinex-portable.mjs'),'');
  const oriented=recover(['orient',carrier,'--full']);assert.equal(oriented.status,'ready');
  assert.equal(oriented.workspaces.length,1);const ws=oriented.workspaces[0];assert.equal(ws.workspaceId,'north-room-setup');
  const archive=outer.entries.find(item=>item.path===ws.archivePath);assert.equal(sha(archive.bytes),ws.archiveSha256);
  const contents=await decodeZipBufferEntries(archive.bytes);assert.equal(contents.errors.length,0);
  assert.deepEqual(contents.entries.map(item=>item.path).sort(),[...artifacts,asset,'.topics/.workspaces/north-room-setup.workspace.md'].sort());
  for(const item of contents.entries){
    assert.doesNotMatch(item.bytes.toString('utf8'),/PRIVATE-(?:MAIL|CONTACT|DIAGRAM)-FIXTURE-ONLY|private-contact-fixture@example\.invalid/);
    assert.ok(!Object.values(originals).some(original=>item.bytes.equals(Buffer.from(original))),'no original acquisition bytes copied');
  }
  const recovered={};
  for(const coordinate of artifacts){const result=recover(['discover-carrier-frontier',carrier,'--focus',`north-room-setup/${coordinate}`,'--read-content','--brief']);assert.equal(result.status,'ready');recovered[coordinate]=result.sourceRead.content;}
  assert.match(recovered[booking],/10:00–11:30 on 2026-04-12/);
  assert.match(recovered[booking],/Facilities desk owns room access/);
  assert.match(recovered[booking],/corroborated by layout record N01/);
  assert.match(recovered[layout],/enter from the west.*east-facing display.*at least 90 cm/);
  assert.match(recovered[layout],/\(10,10\), \(70,10\), \(70,70\), \(10,70\)/);
  assert.match(recovered[layout],/not a verified accessibility standard/);
  assert.match(recovered[mark],new RegExp(sha(sourceGraphic)));
  assert.match(recovered[mark],new RegExp(sha(derivative)));
  assert.match(recovered[mark],/derivative is not byte-identical to source/);
  const link=/\[Printable reduced vector\]\(([^)]+)\)/.exec(recovered[mark])[1];
  assert.equal(path.posix.normalize(path.posix.join(path.posix.dirname(mark),link)),asset);
  assert.equal(contents.entries.find(item=>item.path===asset).bytes.toString('utf8'),derivative);
});
