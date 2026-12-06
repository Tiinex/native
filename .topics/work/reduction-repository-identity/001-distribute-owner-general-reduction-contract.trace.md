# Continuity Context

- Envelope Schema: [tiinex.root.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/tiinex.root.v1.schema.md)
- Parent
  - Parent Schema: [tiinex.project.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/coordination/project/tiinex.project.v1.schema.md)
  - Created At: 2026-10-03 22:13:35
  - Trace: [001-1-3-tiinex-tooling-project.trace.md](https://github.com/Tiinex/business/blob/3ab4720dcaa75944b434932bd5b64e59b54909d6/.topics/initiatives/001-1-3-tiinex-tooling-project.trace.md)
  - Origin:
    - [browse + git](https://github.com/Tiinex/business/blob/3ab4720dcaa75944b434932bd5b64e59b54909d6/.topics/initiatives/001-1-3-tiinex-tooling-project.trace.md)
- Current
  - Current Schema: [tiinex.task.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/core/task/tiinex.task.v1.schema.md)
  - Created At: 2026-12-06 22:46:06
  - Authors: Anchor (ChatGPT)
  - Why: Preserve canonical schema sync and real publication gate
  - Summary: Synchronize the owner-general Reduction contract into Native
  - Status: ready/local

---

# Synchronize the owner-general Reduction contract into Native

## Objective

Distribute the corrected normative Docs Reduction Source Context schema using the canonical schema sync operation; preserve the distinction between local schema bytes and immutable published canonical authority.

## Done Criteria

- Generate and compare the local Native schema pack using the actual candidate Docs schema bytes. Keep generator output rather than manually editing bindings or inventing a Docs commit. Local `schemas sync` wrote five files; `schemas check` reports ready and zero generated drift. The local pack intentionally reports `qualified-local-unpublished` for Reduction. `schemas check --require-published` blocks with exactly `schema-sync.release-publication-required` for that schema, and Native's existing publication-binding regression correctly fails until publication.
- Sigma merges the reviewed Docs change and actually publishes that exact clean Docs tree; use the existing Core command from the Core root to synchronize Native against the actual immutable published Docs commit: `node tools/tiinex-portable.mjs schemas sync ../native --docs ../docs --docs-commit <published-docs-commit> --published`. Verify `node tools/tiinex-portable.mjs schemas check ../native --docs ../docs --docs-commit <published-docs-commit> --published --require-published`, then Native tests and normal npm publication. Do not push this local draft pack to an auto-publishing master before this step.
- After both Core and Native releases, use the normal bootstrap manufacture with that exact qualified composition; verify one bounded authoring replay before consumer cutover. No Marketplace release required merely to provide Forge a replacement bootstrap. No destructive apply or role/schema migration implied.

## Scope

Five generated schema outputs (`Reduction` Markdown, binding, projection, dependent `Redaction` runtime projection, catalog) and this Task in Native. No changes to executable schema companion, prior canonical immutable references, or schema publication tests. A local unpublished draft is an intermediate work product, not release acceptance.

## Dependencies

- [Tooling Project](https://github.com/Tiinex/business/blob/3ab4720dcaa75944b434932bd5b64e59b54909d6/.topics/initiatives/001-1-3-tiinex-tooling-project.trace.md).
- Docs candidate `.topics/.schemas/reduction/tiinex.reduction.v1.schema.md` in the same successor carrier; Core candidate `.topics/work/reduction-repository-identity/001-qualify-independent-reduction-sources.trace.md` and its Evidence. Previous Native published binding remains the test reference for the full Core suite; no released version claimed.

---

# Continuity Integrity

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: [001-1-3-tiinex-tooling-project.trace.md](https://github.com/Tiinex/business/blob/3ab4720dcaa75944b434932bd5b64e59b54909d6/.topics/initiatives/001-1-3-tiinex-tooling-project.trace.md)
  - Value: YlMb1HXKR832_oAFuyIni3y_5gPLlNkz5kZKNhX02XA

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: self
  - Value: VgswSumg3Sj5cXtawuQVJKQx_JK8mD3LcMRUtqPpiDc