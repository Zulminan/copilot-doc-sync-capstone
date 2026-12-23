# GitHub Copilot Agentic SDLC Instructions (KAN-2)
- Keep I/O at the edges (github-client.js, local-files.js, sync.js, cli.js).
- Missing data must use the single constant NOT_FOUND from src/dto.js.
- All repository-sourced text goes through escapeInline, URLs through safeUrl, and output through redact.
- Secrets are read only from environment variables; never logged or accepted as CLI args.
- Tests: test/unit/*.test.js for modules, and test/integration/cli.test.js against test/helpers/mock-github.js (no internet).
- Name tests after requirement IDs (AC-1, AC-2, AC-3).
- Files under tools/doc-sync/ and docs/PROJECT_DOCS.md use LF line endings (.gitattributes).
