# Continuity Context

- Envelope Schema: [tiinex.root.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/tiinex.root.v1.schema.md)
- Parent
  - Parent Schema: [tiinex.task.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/core/task/tiinex.task.v1.schema.md)
  - Created At: 2026-12-17 20:44:27
  - Trace: [001-retire-superseded-native-execution-history-at-release-checkpoint.trace.md](../work/release-lineage-reduction/001-retire-superseded-native-execution-history-at-release-checkpoint.trace.md)
  - Origin:
    - [relative](../work/release-lineage-reduction/001-retire-superseded-native-execution-history-at-release-checkpoint.trace.md)
- Current
  - Current Schema: [tiinex.reduction.v1](https://github.com/Tiinex/docs/blob/34c90267cda510ee74c24970167a36453278e490/.topics/.schemas/reduction/tiinex.reduction.v1.schema.md)
  - Created At: 2026-12-17 20:44:45
  - Authors: Anchor
  - Why: Retire superseded execution history after the published release candidate checkpoint
  - Summary: Retire historical Native integration CI investigation
  - Status: ready/local

---

# Retire historical Native integration CI investigation

## Source Context

- carrier-only
  - Source: `tiinex-core-003.handoff-package.zip::native::.topics/work/integration-ci-composition/001-1-native-ci-failure-and-explicit-compatible-core-test-composition.trace.md`
    - sha256: `46f30c53be2d9b1afc07cdaf8555a349f15644b4b12f9564d4ecae177b97980d`
  - Source: `tiinex-core-003.handoff-package.zip::native::.topics/work/integration-ci-composition/001-qualify-native-integration-tests-independently-of-publication-or.trace.md`
    - sha256: `b98aed60ab1cb6f7e6d0b490c838bfe9396f7cfe00090d4cad885f1392bc91d5`

## Carry-Forward State

The implementation, workflow definitions, lock and README own the retained integration behavior. Earlier hosted CI/publish attempts installed incompatible Core 0.1.1 and failed validation (8 pass, 4 fail reported); published 0.63.0 alone gave 12/14. Native uses explicit immutable compatible Core source pin 8cbb810a11d8bbf466460c207a259bd33183df43 for integration tests, with exact published release helper 0.63.0 independently locked; local script restores the installed helper. Prior isolated validation 14/14 and pack dry-run succeeded. Do not silently fall back to floating latest or skip integration tests. Later changes can require a compatible pin update. Current Resume and release validation work remains separate. No claim that historical hosted workflow or registry publication passed.

### Reduced Leaves / Expansion Boundary

- **001-1-native-ci-failure-and-explicit-compatible-core-test-composition.trace.md**
  - Leaf: [leaf](tiinex-core-003.handoff-package.zip::native::.topics/work/integration-ci-composition/001-1-native-ci-failure-and-explicit-compatible-core-test-composition.trace.md)
  - Collapse To: [historical endpoint](tiinex-core-003.handoff-package.zip::native::.topics/work/integration-ci-composition/001-qualify-native-integration-tests-independently-of-publication-or.trace.md)
  - Disposition: retired
  - Why: historical execution detail superseded by the maintained implementation and retained current work; exact source remains recoverable.

## Loss And Uncertainty

Historical attempts, detailed test conditions and intermediate measurements are removed from the current Workspace view. No new lifecycle acceptance, Windows/registry/hosted CI outcome or unresolved semantic question is inferred. Preserve the exact pre-delete `tiinex-core-003.handoff-package.zip` outside Git. The same removed trace bytes were independently matched to published Git blobs at the commits listed below; existing deeper historical dependencies retain their original declared recovery limits.

## Validation

Actor-reviewed after Sigma confirmed the first commit and push. Exact carrier Workspace and candidate preimages verified by the maintained reduction-preflight; destructive apply is separately conditional on eligible and exact currentness/reissue proof. Published GitHub blob SHA-1 for each trace matched the local preimage, with original declared self integrity below. The Source Context uses the exact carrier coordinates required by the local maintenance adapter, and the published immutable links also permit recovery without relying solely on this ZIP.

- [001-1-native-ci-failure-and-explicit-compatible-core-test-composition.trace.md](https://github.com/Tiinex/native/blob/1285fc3ef7117f90460bfaca7e6e0024d4fc0178/.topics/work/integration-ci-composition/001-1-native-ci-failure-and-explicit-compatible-core-test-composition.trace.md) — c14n-v2 `3EP2IJB2Ded3r58xkSJ-dPHAwVChoL8IncfWDCFHERo`
- [001-qualify-native-integration-tests-independently-of-publication-or.trace.md](https://github.com/Tiinex/native/blob/1285fc3ef7117f90460bfaca7e6e0024d4fc0178/.topics/work/integration-ci-composition/001-qualify-native-integration-tests-independently-of-publication-or.trace.md) — c14n-v2 `HlxTj0nwAg7aN761PU7KTQDZWSIjlbs6WOAk_7I1cZw`

---

# Continuity Integrity

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: [001-retire-superseded-native-execution-history-at-release-checkpoint.trace.md](../work/release-lineage-reduction/001-retire-superseded-native-execution-history-at-release-checkpoint.trace.md)
  - Value: zhgKN6sd0mcsan54uUBjRviVBVmZ4pF1DoxWo1Y8CXc

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: self
  - Value: ZlK_QtB6dAbwPuRZy0IhJjSKCfJkaJPciBJhKvpmFWs