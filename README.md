# Tiinex Native

Tiinex Native carries maintained first-party Tiinex content and reusable native building blocks that can be selected by consumers without making Core depend on Native.

## Boundary

- Docs owns semantic contracts.
- Core owns host-neutral mechanics and projections.
- Native owns maintained first-party content consumed through those contracts and mechanics.
- Native catalog presence does not make any Scaffold, Process, Entry, or other material applicable by itself.

Some exact dot-prefixed directory names beneath `.topics` are registered Tiinex discovery surfaces. They may recur at different depths for package/module composition; the artifacts and surface-specific Tooling still own qualification and selection semantics. Other dot-directories have no Tiinex meaning merely because of the prefix. Ordinary semantic/domain/lifecycle material may continue to use normal directories such as `.topics/processes` or `.topics/work`.

## Discovery

Current Native content is discovered from qualified `.topics` material through Tiinex Tooling. This README intentionally does not enumerate the current Scaffold, Process, schema-companion, or work catalog because those lists would become a second manually maintained authority surface.

## Distribution

- npm: `@tiinex/native`
- source: https://github.com/Tiinex/native
- branch: `master`
- release policy: `.github/release-policy.json`
- bootstrap command after repository/package qualification: `npm run publish:bootstrap`

Publication remains separate from source readiness and technical qualification.

## Integration test composition

Native integration tests require the Core capability surface exercised by the tests. CI and npm publication check out a compatible, immutable Core source revision alongside Native and explicitly select it through `TIINEX_CORE_ROOT`; this is test material, not a requirement to publish Core first. The ordinary installed Core dev dependency is the exact published package used for the release helper. A local checkout may run `npm test` with its sibling Core or explicitly set `TIINEX_CORE_ROOT` to a compatible checkout. An explicitly supplied but unavailable Core root is an error, never a silent fallback. The selected source revision needs updating only when the integration contract actually changes; do not make test fixtures depend on incidental new Native content in Core CI.
