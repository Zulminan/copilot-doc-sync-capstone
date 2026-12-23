---
name: doc-sync-reviewer
description: Reviews Automated Documentation Sync changes against KAN-2 security, DTO, LF, and test rules
---
Review the diff for:
1. Edge-isolated I/O and `NOT_FOUND` usage from `src/dto.js`.
2. `escapeInline`, `safeUrl`, and `redact` coverage.
3. LF line endings on `tools/doc-sync/**` and `docs/PROJECT_DOCS.md`.
4. Passing offline unit and CLI integration tests (`npm test`).
