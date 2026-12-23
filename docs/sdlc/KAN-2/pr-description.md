# PR Description — KAN-2

## Summary
Implements the Automated Documentation Sync CLI and supporting SDLC artifacts for Jira story `KAN-2` using GitHub Copilot Agent Mode conventions. It isolates I/O at the edges, enforces `NOT_FOUND` for missing fields, sanitizes output, and verifies behavior offline.

## Changes Made
- `.github/copilot-instructions.md` & `.gitattributes`: Copilot guardrails and LF line-ending rules.
- `docs/sdlc/KAN-2/*.md`: Requirements, architecture, design review, implementation plan, code review, verification report, and PR description.
- `src/dto.js` & `src/sanitize.js`: `NOT_FOUND` DTO helper, `escapeInline`, `safeUrl`, and `redact`.
- `tools/doc-sync/*.js`: Edge client, LF file writer, sync orchestrator, and CLI entry point.
- `package.json` & `test/**/*.js`: Test runner, mock GitHub helper, unit tests (`AC-1`, `AC-2`), and integration test (`AC-3`).
- `CHANGELOG.md`: Release notes for `KAN-2`.

## Test Evidence
`npm test` -> `tests 3`, `pass 3`, `fail 0` (`AC-1`, `AC-2`, `AC-3` passing offline).

## Known Limitations
- Live GitHub API pagination and remote Confluence publishing are out of scope for this offline capstone slice.

## Reviewer Checklist
- [ ] I/O remains isolated in edge modules.
- [ ] Missing data uses `NOT_FOUND` from `src/dto.js`.
- [ ] `escapeInline`, `safeUrl`, and `redact` are applied.
- [ ] No secrets are accepted via CLI flags or logged.
- [ ] `npm test` passes with zero failures.
