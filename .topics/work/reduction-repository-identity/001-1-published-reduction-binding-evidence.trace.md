# Continuity Context

- Envelope Schema: [tiinex.root.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/tiinex.root.v1.schema.md)
- Parent
  - Parent Schema: [tiinex.task.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/core/task/tiinex.task.v1.schema.md)
  - Created At: 2026-12-06 22:46:06
  - Trace: [001-distribute-owner-general-reduction-contract.trace.md](001-distribute-owner-general-reduction-contract.trace.md)
  - Origin:
    - [relative](001-distribute-owner-general-reduction-contract.trace.md)
- Current
  - Current Schema: [tiinex.evidence.v1](https://github.com/Tiinex/docs/blob/9ef3c2caed38152b1948c93cb45c985786660d91/.topics/.schemas/core/evidence/tiinex.evidence.v1.schema.md)
  - Created At: 2026-12-06 23:11:17
  - Authors: Anchor (ChatGPT)
  - Why: Preserve exact canonical publication reconciliation and validation
  - Summary: Published Reduction schema binding completion
  - Status: ready/local

---

# Published Reduction schema binding completion

## Supported Claim Or Question

- Supported Claim Or Question: Does Native distribute the exact published owner-general Reduction contract with complete immutable canonical schema bindings?
- Evidence Role: Independent exact Git source verification, deterministic generated pack reconciliation and local Native regression, not npm release acceptance.

## Provenance

- Known Source: Docs master `34c90267cda510ee74c24970167a36453278e490`, Git tree `1afa6712ada39feea12fff133a49325beb84cf3c`; Native master `8d0c6d5b76eb85b081e0395cd2188edd88f47918`, tree `34eb555d65a199046ba4715b3115d05c5edc62e5`; Core master `23f5c2edb1ee7ab11aeb652b98afca35179e97f1`, tree `b7692392a4fd3513a2f1dbd2e970d6c4744081bb`. Reconstructed all three Git trees from carried files and matched exact remote tree identities. Native publish job [146285985381](https://github.com/Tiinex/native/actions/runs/47714019388/job/146285985381) failed its publication-boundary test on Reduction's local unpublished binding.
- Preservation Basis: Exact published source identities, generated pack and compact local verification; no duplicate logs or sidecars.
- Provenance Limits: Linux Node 22.16.0 and local Core source. GitHub Actions was read, not rerun or mutated. No registry publication or Windows host acceptance.

## Evidence Material

- published-binding-reconciliation
  - Material: `schemas sync` with exact verified Docs commit, `--published`, on the copied Native snapshot. 111 schemas, 164 expected generated files, four generated files written, 160 unchanged, zero errors and warnings. `schemas check --published --require-published` reports ready, driftCount 0, staleCanonicalSchemaCopies 0. Reduction source blob `74715c448cc88b60596f2b489d09524b6853cc56`. Changed catalog, Reduction binding, Reduction runtime projection and dependent Redaction runtime projection; no schema Markdown changes.
  - Material Kind: Actual deterministic reconciliation and check.
  - Description: The formerly unpublished local binding is now derived from the exact published canonical source. Native `TIINEX_CORE_ROOT=<verified-core-root> npm run validate` passes 8/8 tests and npm pack dry-run. An initial direct test invocation without the required Core package failed module resolution; corrected by using Native's existing local-Core test runner, not by weakening tests.
- release-routine-gap
  - Material: [Native publish workflow](https://github.com/Tiinex/native/blob/8d0c6d5b76eb85b081e0395cd2188edd88f47918/.github/workflows/publish.yml) and [CI workflow](https://github.com/Tiinex/native/blob/8d0c6d5b76eb85b081e0395cd2188edd88f47918/.github/workflows/ci.yml). Both validate an exact checkout but neither prepares published schema binding updates. Sigma explicitly identified recurring manual sync as undesirable. Preserve exact tested-source publication and separate automatic preparation from the publish job.
  - Material Kind: Exact source review and operator feedback.
  - Description: The gate correctly blocked an unpublished binding; missing routine to prepare the subsequent canonical distribution change is the process gap. See the separate automation Task. No GitHub workflow implementation or permissions configured in this delivery.

## Preservation And Fidelity

- Preservation State: Native generated outputs and this Evidence; all other source Workspaces unchanged. Actual remote Docs revision established before generator invocation.
- Fidelity Notes: Exact local candidate not yet committed or published; published in this Evidence refers to canonical Docs source only.
- Known Losses: No actual registry install, release workflow rerun or extension composition acceptance. Future automation remains open.

## Interpretation Limits

- Does Not Prove: successful npm publication, automatic future synchronization, or resolution of the separate host schema source composition conflict.
- Must Not Be Treated As: permission to disable publication checks or fabricate source commit metadata.
- Not Yet Used As: final release acceptance.

---

# Continuity Integrity

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: [001-distribute-owner-general-reduction-contract.trace.md](001-distribute-owner-general-reduction-contract.trace.md)
  - Value: VgswSumg3Sj5cXtawuQVJKQx_JK8mD3LcMRUtqPpiDc

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: self
  - Value: 1VjjqO-8jFqZZ_Qc5K3qsTtLI0vMkBV6-76VyYkDCwY