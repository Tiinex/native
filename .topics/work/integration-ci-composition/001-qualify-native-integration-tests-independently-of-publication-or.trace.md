# Continuity Context

- Envelope Schema: [tiinex.root.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/tiinex.root.v1.schema.md)
- Current
  - Current Schema: [tiinex.task.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/core/task/tiinex.task.v1.schema.md)
  - Created At: 2026-12-07 23:20:22
  - Authors: Anchor (ChatGPT)
  - Summary: Qualify Native integration tests independently of publication order
  - Status: ready/local

---

# Qualify Native integration tests independently of publication order

## Objective
Correct failed Native CI and Publish npm validation against an obsolete installed Core dependency while preserving exact local and hosted test composition, strict source qualification and the normal automatic release path.

## Done Criteria
- Establish the actual failing dependency and operations from GitHub Actions logs; reproduce the limits of an already published Core rather than assume a version update fixes every integration test.
- Select an explicit immutable compatible Core source revision in both Native workflows, without requiring the same unpublished Core change to reach npm first. Missing explicit source is a blocker, never silent fallback.
- Keep an exact published Core dev dependency for the release helper and restore it after local source integration tests. No manual publication-order ritual or unbounded latest dependency. Pin updates are only needed if the integration contract changes.
- Validate Native using the explicit compatible Core test source and pack check; preserve all Native semantic content, existing release policy and published package boundary.

## Scope
Native CI and Publish npm workflows, package dev dependency and lock, test-local-core script, README and work evidence. No skipped tests, new runtime dependency, release bump, remote mutation or new Native semantic convention.

## Dependencies
Core integration contract at immutable source commit 8cbb810a11d8bbf466460c207a259bd33183df43; published Core 0.63.0 lock identity for release tooling; existing Native integration suite and automatic release runner.

---

# Continuity Integrity

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: self
  - Value: HlxTj0nwAg7aN761PU7KTQDZWSIjlbs6WOAk_7I1cZw