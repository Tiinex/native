# Continuity Context

- Envelope Schema: [tiinex.root.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/tiinex.root.v1.schema.md)
- Current
  - Current Schema: [tiinex.scaffold.v1](https://github.com/Tiinex/docs/blob/70bdfd1efe39057f2453d3ef40c35799f92fd63e/.topics/.schemas/scaffold/tiinex.scaffold.v1.schema.md)
  - Created At: 2026-12-07 00:59:00
  - Authors: Anchor (ChatGPT)
  - Summary: Minimal additive Workspace Role Root Scaffold
  - Status: ready/local

---

# Tiinex Workspace Role Root Scaffold

## Scaffold Identity

- Scaffold Handle: tiinex.native.workspace-role.v1
- Scaffold Name: Tiinex Workspace Role Root
- Scaffold Kind: workspace
- Version: 1
- Purpose: Establish the minimal reusable role catalog location in a Workspace that owns durable responsibility definitions; not the entire organization scaffold.
- Owner: Tiinex Native
- Stability: candidate

## Target Boundary

- Target Kind: workspace-root
- Target Root Meaning: root of one explicitly selected owning Workspace source tree
- Root Binding Policy: explicit-invocation
- Required Capability: local inspection for planning; write capability only for separately authorized apply
- Source Mutation Boundary: no mutation during qualification or planning

## Structural Entries

- Roles root
  - Path: .topics/roles
  - Entry Kind: directory
  - Presence: required
  - Entry Role: organization-roles-root

## Composition

- Composition Policy: additive
- Duplicate Entry Policy: exact-duplicate-allowed

## Conflict Policy

- Existing Compatible Material: no-op
- Existing Conflicting Material: block
- Unknown Existing Material: preserve
- Deletion Policy: never

## Generation Bindings

- none

## Validation Boundary

- Qualification Rule: exact Scaffold and referenced authority must qualify before use
- Planning Rule: project create, preserve/no-op, blocked-conflict and unresolved outcomes without mutation
- Apply Rule: separately authorized host or migration mechanism action only
- Failure Policy: fail-closed
- Required Checks: safe relative paths; no conflicting duplicate paths; explicit target binding
- Receipt Requirement: record bounded plan and actual apply outcome

## Interpretation Limits

- Does Not Establish: Role or holder identity, assignment modes, invocation, acceptance, organization membership, Parent ancestry, lifecycle, migration or deletion authority
- Must Not Be Used To Claim: that a role catalog is mandatory for every Workspace or that existing compatible paths are invalid
- Historical Boundary: preserve existing role representations and history until separately qualified maintenance
- Authority Boundary: inclusion in the Native catalog does not establish applicability or authorize assignment
- Host Boundary: a host consumes qualified plans and retains explicit mutation authorization

## Rationale

The roles root is the same structural entry as in the Organization Workspace Scaffold (including its existing entry-role token), so the two can compose exactly rather than produce competing paths. It is also independently useful to a non-organization Workspace. When there is genuinely durable role material, prefer the existing local role catalog; if none exists, create a Topic catalog under this root only when useful, then author canonical Party Roles with truthful Parent relationships. Use the actual Role schema and the Role Development And Maintenance Process for meaning. Do not generate any role, default assignment mode or holder from this structural scaffold. Where a descriptive role cannot be expressed without inventing operational authority, preserve it in an appropriate descriptive artifact and disclose the limitation.

---

# Continuity Integrity

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: self
  - Value:e5wnyPkcSZPBSi3DN7As9c1mkeC7OT0BHNcxCKjDURA