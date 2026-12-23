# Design Review — KAN-2 (Human-in-the-Loop)

## Findings & Risks
1. **Path traversal / unsafe URLs:** Mitigated by keeping file reads scoped to repo root and validating URLs with `safeUrl`.
2. **Secret leakage in CLI errors:** Mitigated by reading tokens only from env vars and running `redact` on output.
3. **CRLF/LF drift across OSes:** Mitigated by `.gitattributes` enforcing LF on `tools/doc-sync/**` and `docs/PROJECT_DOCS.md`.

## Decision
Approved for Step 4 (Implementation Plan) with no scope blockers.
