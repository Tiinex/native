# Continuity Context

- Envelope Schema: [tiinex.root.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/tiinex.root.v1.schema.md)
- Parent
  - Parent Schema: [tiinex.task.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/core/task/tiinex.task.v1.schema.md)
  - Created At: 2026-12-07 23:20:22
  - Trace: [001-qualify-native-integration-tests-independently-of-publication-or.trace.md](001-qualify-native-integration-tests-independently-of-publication-or.trace.md)
  - Origin:
    - [relative](001-qualify-native-integration-tests-independently-of-publication-or.trace.md)
- Current
  - Current Schema: [tiinex.evidence.v1](https://github.com/Tiinex/docs/blob/9ef3c2caed38152b1948c93cb45c985786660d91/.topics/.schemas/core/evidence/tiinex.evidence.v1.schema.md)
  - Created At: 2026-12-07 23:20:24
  - Authors: Anchor (ChatGPT)
  - Summary: Native CI failure and explicit compatible Core test composition
  - Status: ready/local

---

# Native CI failure and explicit compatible Core test composition

## Supported Claim Or Question
- Supported Claim Or Question: Why did Native CI and Publish npm validation fail, and can the integration tests qualify without relying on an unpublished Core npm version?
- Evidence Role: Actual workflow log diagnosis and bounded local test composition validation, not hosted CI or npm publication acceptance.

## Provenance
- Known Source: Native commit 633ca8743d818f2d0d7a01c4b430e2f36fb7a9cf; CI run 47938538212 job 147045576871; publish run 47938537948 job 147045577191. Both failed npm run validate. Source checkout and prior combined carrier SHA-256 074d32e6aa42e73e893693ddd4a0997f0617ccd0d9576b54f1c0bbf1af9cb4cf. Published Core 0.63.0 integrity copied from exact previously locked extension dependency. Compatible source pin 8cbb810a11d8bbf466460c207a259bd33183df43; carried source matched its GitHub blob identities for package.json, CLI run, catalog, scaffold-plan and decision-time test.
- Preservation Basis: Preserve workflow/test source, lock coordinates and compact outcomes; no credentials or unrelated logs. Native semantic content remains unchanged.
- Provenance Limits: Local Node 22.16.0 Linux, not GitHub Node 24 or fresh registry install. Published Core 0.63.0 fixture recovered from prior qualified embedded runtime, not a newly retrieved registry tarball. Five relevant source blobs matched pin; no claim complete checkout attestation.

## Evidence Material
- remote-failure
  - Material: CI npm ci installed Core 0.1.1. The knowledge-cultivation boundary module failed ERR_PACKAGE_PATH_NOT_EXPORTED for scaffolds/scaffold.parse.js; other tests failed catalog input requirement and unsupported init-workspace. Reported 8 passes and 4 failures (one failing module contains additional tests). Both CI and Publish npm stopped validation before release.
  - Material Kind: Actual GitHub Actions job log.
  - Description: Integration tests were running against an incompatible older package, not failing due to Native knowledge content.
- dependency-probe
  - Material: Isolated Native tests against recovered Core 0.63.0 produced 12/14 passes; two failures still require later catalog relatedMatches and scaffold handle support. The exact published dependency alone is insufficient for the current integration contract.
  - Material Kind: Executed isolated dependency probe.
  - Description: Do not declare the issue solved merely by updating the lockfile. Source and published release-helper roles are distinct.
- correction
  - Material: Both workflows check out Native in native and Core in core, explicitly use TIINEX_CORE_ROOT and immutable compatible Core source 8cbb810a11d8bbf466460c207a259bd33183df43, with credentials not persisted. Dev dependency is exact published 0.63.0 with matching lock record. test-local-core.mjs fails when an explicit source root cannot be established; existing temporary link-and-restore tests use selected source and restore installed helper. README documents boundaries.
  - Material Kind: Local workflow, dependency and script correction.
  - Description: Compatible test source already exists as a committed revision; no dependency on its future registry release. No test disabled or floating branch substituted. Future contract changes may require pin maintenance, not every ordinary release.
- validation
  - Material: Executed npm run validate in an isolated Native copy with installed Core 0.63.0 fixture and TIINEX_CORE_ROOT pointing to the matching predecessor Core source; 14/14 tests passed and npm pack dry-run succeeded. Separate integration of the candidate Core is covered by its full local suite and carried-content bootstrap check.
  - Material Kind: Local validation.
  - Description: The next real hosted workflow remains the authoritative CI check; no GitHub job rerun or registry publication performed here.

## Preservation And Fidelity
- Preservation State: Explicit source pin, exact release-helper lock and regression disposition retained. Original method artifacts and release policy unchanged.
- Fidelity Notes: Integration source and installed release helper have separate responsibilities. Pin changes require explicit compatibility evidence; do not replace with arbitrary latest.
- Known Losses: No fresh npm ci registry retrieval, exact hosted runner replay or official release prepare/publish execution.

## Interpretation Limits
- Does Not Prove: Future source changes are compatible with the immutable test pin, registry integrity fetch succeeded in this environment, or new GitHub jobs will necessarily pass.
- Must Not Be Treated As: Permission to skip integration tests, to publish automatically from this session, or to make the operator manually synchronize releases.
- Not Yet Used As: hosted CI/npm acceptance; normal merge/commit/push invokes the repaired workflows.

---

# Continuity Integrity

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: [001-qualify-native-integration-tests-independently-of-publication-or.trace.md](001-qualify-native-integration-tests-independently-of-publication-or.trace.md)
  - Value: HlxTj0nwAg7aN761PU7KTQDZWSIjlbs6WOAk_7I1cZw

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: self
  - Value: 3EP2IJB2Ded3r58xkSJ-dPHAwVChoL8IncfWDCFHERo