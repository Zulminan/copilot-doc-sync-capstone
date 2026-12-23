# Implementation Plan — KAN-2

| Order | Task | Depends On | Files |
|---|---|---|---|
| T1 | DTO & Sanitization helpers | None | `src/dto.js`, `src/sanitize.js` |
| T2 | Edge readers (`github-client.js`, `local-files.js`) | T1 | `tools/doc-sync/github-client.js`, `tools/doc-sync/local-files.js` |
| T3 | Sync orchestrator & CLI | T1, T2 | `tools/doc-sync/sync.js`, `tools/doc-sync/cli.js` |
| T4 | Unit & offline integration tests + package.json | T3 | `package.json`, `test/unit/*.test.js`, `test/integration/cli.test.js`, `test/helpers/mock-github.js` |
