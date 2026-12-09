# Continuity Context

- Envelope Schema: [tiinex.root.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/tiinex.root.v1.schema.md)
- Parent
  - Parent Schema: [tiinex.transition.definition.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/transition/definition/tiinex.transition.definition.v1.schema.md)
  - Created At: 2026-10-05 20:29:02
  - Trace: [001-2-1-1-1-1-transfer-responsibility-artifact-first.trace.md](001-2-1-1-1-1-transfer-responsibility-artifact-first.trace.md)
  - Origin:
    - [relative](001-2-1-1-1-1-transfer-responsibility-artifact-first.trace.md)
- Current
  - Current Schema: [tiinex.transition.definition.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/transition/definition/tiinex.transition.definition.v1.schema.md)
  - Created At: 2026-10-05 20:29:04
  - Authors: Anchor (local review candidate)
  - Why: Reconcile exact Cultivate R2 guidance with current shared operational and continuity candidate; preserve owner and subject identity.
  - Summary: Preserve meaningful recoverable state before survivability risk becomes unacceptable and evaluate cold recovery separately from recipient coaching or repair.
  - Status: draft/local

---

# Checkpoint And Evaluate Cold Recovery

## Transition Identity

- Name: Checkpoint And Evaluate Cold Recovery
- Version: 1
- Canonical Identifier: tiinex.process.session-grounding.checkpoint-and-evaluate-cold-recovery.v1
- Transition Family: session-grounding-and-continuity
- Human Label: Checkpoint And Evaluate Cold Recovery
- Related Definition: [Checkpoint And Evaluate Cold Recovery](001-1-1-1-1-1-1-checkpoint-and-evaluate-cold-recovery.trace.md)

## Purpose And Scope

- Purpose: Preserve meaningful recoverable state before survivability risk becomes unacceptable and evaluate cold recovery separately from recipient coaching or repair.
- Semantic Boundary: Checkpoint frequency follows progress/risk rather than turn count; carrier labels never manufacture acceptance, completion or lifecycle closure. A partial work disposition and complete transport for its declared recovery scope are separate; an incomplete required closure is not a recovery-complete checkpoint.
- Intended Domains: bounded session grounding, recovery and continuity according to the owning Process
- Not Intended For: hidden execution state, authority inference from presence, or provider-specific semantics outside the semantically owning Process

## Input Roles

- responsibility transfer disposition
  - Meaning: the bounded session/transfer state after any recipient-transfer decision
  - Minimum Count: 1
  - Maximum Count: 1
  - Acquisition Policy: invocation-provided
  - Target Kind: non-artifact

## Output Roles

- cold recovery disposition
  - Meaning: a qualified complete recovery carrier or an explicitly qualified set of sibling carriers covering the declared recovery scope plus bounded retrospective/acceptance state, or an explicit checkpoint/recovery blocker
  - Minimum Count: 1
  - Maximum Count: 1
  - Target Kind: non-artifact

## Lifecycle And Continuity Effects

### Lifecycle Effects

- produce cold recovery disposition
  - Target Binding: cold recovery disposition
  - Effect: create-new
  - Logical Continuity: no-subject-effect

### Parent Effects

- none

## Relation Effects

- none

## Applicability And Conditions

- Applicability Meaning: applicable when meaningful state should survive a host/session boundary or when cold-start recovery quality is being evaluated
- Unknown Meaning: if a qualified checkpoint cannot be produced or the cold result cannot be separated from coaching, preserve the evaluation limitation rather than claiming recovery completeness

## Complete Checkpoint Delivery

### Recovery Scope Qualification

For an intended complete continuation, qualify the intended working-set boundary against the most recent known complete recovery state for that same scope, not merely an immediately preceding partial carrier. Use qualified predecessor reuse and member-level comparison where available. Establish which Workspace identities, member files, governing Entry/Handoff and required context, current work/results and unresolved dispositions are recoverable from the delivered carrier itself. An unchanged identity or green transport check alone does not establish member coverage or semantic currentness. The next actor must not need the previous chat or volatile local files. Record intentional replacements, reductions or retirements with the natural owner's disposition, including where remaining knowledge and provenance can be recovered; do not silently relabel a partial recovery as complete. A bounded experiment or work slice may intentionally have a smaller scope; label it as such and do not substitute it for an intended full checkpoint. Where the required complete boundary cannot be established, preserve the blocker and actual scope, rather than assert completeness. Check actual receiver recovery separately from acceptance and authority; reuse inherited sources without assuming new execution or transfer permission.

### Manufacture And Delivery

This boundary applies to durable continuation even without responsibility transfer. Use the supported Tiinex carrier purpose that fits the actual intent: a pointerless Workspace checkpoint for retained local work; a routed Handoff Package for actual qualified transfer; a full bootstrap replacement for runtime replacement only. A bootstrap-only carrier does not preserve work Workspaces, and an intentionally bounded export does not replace a broader recovery checkpoint. Do not invent a Handoff, authority or carrier lineage to obtain a package.

At meaningful progress or a material survivability boundary, preserve actual durable work, open issues, exact source identities and required recovery dependencies in their natural owning material. Preserve the qualified predecessor carrier profile and complete Workspace snapshot set for ordinary progression, including unchanged Workspaces; an explicitly authorized scope change is a distinct transport purpose. Use qualified manufacture, verify actual contents, required closure, integrity and cold orientation/roundtrip against intended receiver needs, then make the canonical carrier (normally one) and exact Tooling-projected transport available on an appropriate durable delivery surface. A valid ZIP or roundtrip is not alone a completeness claim. A checkpoint of unfinished work may be complete for its declared state; name the unfinished semantic work separately. If an indispensable external source cannot be included or independently recovered within the authorized boundary, disclose the exact recovery dependency and do not claim independent recovery of the affected work. No unauthorized redistribution or source retirement follows.

### Optional carrier branching

One complete Handoff Package is the normal recovery/transport choice. When the actual host or operator needs a smaller working/delivery scope, the same exact qualified pointerless predecessor may have explicitly allocated sibling carriers (for example `001-1` and `001-2`). Each is an actual independently qualified Tiinex Handoff Package with its own complete selected Workspace snapshots, existing parent carrier dimension, local sibling ordinal and Tooling-projected transport. Retain the exact parent SHA-256 from the manufacture receipt; Package V1 lineage labels alone do not prove parent byte identity. This is optional outside constrained hosts; there is no universal package byte ceiling, no ZIP-volume format, and no reassembly instruction. A split is never a substitute for a required formal Handoff route: retain its separately qualified topology and authority. The carrier sibling index is a caller-coordinated transport choice, not a global reservation or semantic Parent.

Before presenting siblings as full recovery, qualify their combined Workspace/member coverage and exact source identities against the intended complete boundary; account explicitly for omitted/duplicated Workspaces, cross-Workspace dependencies and any scoped disposition. Each sibling alone is bounded at the complete-Workspace boundary; do not claim independent full recovery from one part or silently relabel part of a single Workspace as complete. Preserve the exact qualified source and provenance until the intended scope is recovered. If independent carrier qualification or required closure cannot be achieved, report that limitation rather than chopping an archive into fragments or disguising a partial export as complete. Actual receiver capability and resources remain host concerns; a successful manufacture does not prove every receiver can consume the result.

Do not deliver a diff, patch, loose changed artifacts, repository export, rebuild recipe, status note, or reference to temporary working files as a substitute for the canonical carrier, including as the default secondary continuation or integration handoff alongside it. Internal development diffs and separately requested review evidence can be useful but are not recovery authority, and must not be required to assemble the delivered state. Ordinary user-requested non-continuity deliverables remain permissible; the rule does not require a new carrier for unchanged discussion or every action. Preserve complete content composition when delivering a runtime replacement; do not make reconstruction from an earlier bootstrap plus changes a prerequisite.

If manufacture, qualification, closure or actual delivery cannot be established, report the exact blocker and the latest verified checkpoint if available, keep stronger recovery/transfer claims blocked, and use the owning host recovery guidance. Do not silently downgrade the deliverable to a partial package or alternative assembly procedure.

### Working recovery versus receiver delivery

A complete checkpoint of ongoing work and a completed receiver deliverable can have different declared purposes and scopes. For example, when replacing ordinary acquisition text with reusable knowledge, keep permitted reversible acquisition custody outside the intended consumer Workspace; a working recovery scope may retain a separately identified acquisition source where it is necessary, authorized and actually recoverable. The receiver deliverable contains the cultivated knowledge and its genuinely required dependencies, not the ordinary source merely to make later editing convenient. Use a deliberately qualified output scope or separate derived carrier, not silent removal from a previously complete continuation. Keep the original acquisition intact at its proper owner/custody boundary. Explicitly distinguish unfinished source-dependent work from a source-independent deliverable; an unfinished semantic result does not justify incomplete transport of its declared recovery scope. This does not grant retention, disclosure or destructive Reduction authority.

## Authoring Bindings

- none

## Placement Intent

### Destination Bindings

- none

### Output Placements

- cold recovery disposition
  - Output Binding: cold recovery disposition
  - Placement Intent: no-materialization

## Interpretation Limits

- Does Not Prove: acceptance, Task closure, completion or guaranteed host durability
- Must Not Be Inferred: that a Major/checkpoint filename, package presence or one successful recovery run is semantic acceptance
- Execution Boundary: the Transition Definition is reusable Process topology; concrete grounding truth remains in qualified Entry/Handoff/Role/Task/material and the actual host/runtime observations.

---

# Continuity Integrity

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: [001-2-1-1-1-1-transfer-responsibility-artifact-first.trace.md](001-2-1-1-1-1-transfer-responsibility-artifact-first.trace.md)
  - Value: t9nJtc6_jwE4PdNiGgZKoS0Y2o1-fkn_95Hc-dwzr38

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: self
  - Value: HB0B9Snph3BXgX1z7jfKJQ9PR-3gm8BhWKw0TRsjZwE