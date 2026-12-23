# Requirements — KAN-2 (Automated Documentation Sync)

## 1. Functional Requirements
- Read repository metadata and documentation files to sync `docs/PROJECT_DOCS.md` via `tools/doc-sync/`.
- Support offline/mocked GitHub responses during tests (`test/helpers/mock-github.js`).
- Output structured summaries and changelog entries for PR workflows.

## 2. Non-Functional Requirements
- Keep I/O isolated at the edges (`github-client.js`, `local-files.js`, `sync.js`, `cli.js`).
- Enforce LF line endings on `tools/doc-sync/**` and `docs/PROJECT_DOCS.md`.
- Zero network calls required during unit and integration test runs.

## 3. Acceptance Criteria
- **AC-1 (Missing Data):** Missing fields use the single `NOT_FOUND` constant from `src/dto.js`.
- **AC-2 (Sanitization & Secrets):** Repository text uses `escapeInline`, URLs use `safeUrl`, output uses `redact`, and secrets come only from environment variables.
- **AC-3 (Verification):** Unit tests (`test/unit/*.test.js`) and CLI integration tests (`test/integration/cli.test.js`) pass.

## 4. Edge Cases
- Empty repository or missing README/docs files.
- Invalid or unsafe URLs in source metadata.
- Unset environment variables or missing CLI flags.
