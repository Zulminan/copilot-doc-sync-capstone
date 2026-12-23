import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { runCli } from '../../tools/doc-sync/cli.js';
import { createMockFetcher } from '../helpers/mock-github.js';

test('AC-3: CLI writes LF markdown using mocked GitHub client', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'doc-sync-'));
  const outFile = path.join(tmpDir, 'PROJECT_DOCS.md');

  const { markdown } = await runCli(['--repo', 'Zulminan/demo', '--out', outFile], {
    fetcher: createMockFetcher({
      title: 'Demo Repo',
      repoUrl: 'https://github.com/Zulminan/demo',
      summary: 'Synced cleanly',
      updatedAt: '2026-12-23T00:00:00.000Z',
    }),
  });

  const written = await fs.readFile(outFile, 'utf8');
  assert.equal(written, markdown);
  assert.equal(written.includes('\r\n'), false);
  assert.match(written, /Demo Repo/);
});
