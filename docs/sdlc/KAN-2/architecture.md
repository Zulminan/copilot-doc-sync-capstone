# Architecture — KAN-2 (Automated Documentation Sync)

## 1. High-Level Data Flow
GitHub / Local Metadata -> Edge Readers (github-client.js, local-files.js) -> Pure DTO & Sanitization (src/dto.js, escapeInline, safeUrl, redact) -> Sync Orchestrator (sync.js) -> CLI & Docs Output (cli.js, docs/PROJECT_DOCS.md)

## 2. Components & Responsibilities
- `src/dto.js`: Defines single `NOT_FOUND` constant and normalized doc DTOs.
- `tools/doc-sync/github-client.js`: Fetches repo/PR metadata (injectable/mockable client for offline tests).
- `tools/doc-sync/local-files.js`: Reads local files safely and enforces LF-normalized output.
- `tools/doc-sync/sync.js`: Coordinates sync logic and redaction/escaping before rendering.
- `tools/doc-sync/cli.js`: Parses CLI flags, reads secrets strictly from env vars, invokes sync.
- `docs/PROJECT_DOCS.md`: Generated/synced documentation output.

## 3. Security & Constraints
- No secrets in CLI args or logs; read from `process.env` only.
- Missing values always map to `NOT_FOUND`.
- All external URLs validated via `safeUrl`; text escaped via `escapeInline`; logs/output redacted via `redact`.
