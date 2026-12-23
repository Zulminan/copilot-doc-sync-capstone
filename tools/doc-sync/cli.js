import path from 'node:path';
import { syncDocs } from './sync.js';

export async function runCli(argv = process.argv.slice(2), deps = {}) {
  const repoIndex = argv.indexOf('--repo');
  const repoSlug = repoIndex !== -1 ? argv[repoIndex + 1] : '';
  const outIndex = argv.indexOf('--out');
  const outputPath =
    outIndex !== -1 && argv[outIndex + 1]
      ? argv[outIndex + 1]
      : path.resolve(process.cwd(), 'docs/PROJECT_DOCS.md');

  const fetcher =
    deps.fetcher ||
    (async () => ({
      title: 'Copilot Doc Sync Capstone',
      repoUrl: 'https://github.com/Zulminan/copilot-doc-sync-capstone',
      summary: 'Automated documentation sync',
      updatedAt: new Date().toISOString(),
    }));

  const result = await syncDocs({ repoSlug, outputPath, fetcher });
  return result;
}

const isDirectRun = process.argv[1]?.endsWith('cli.js');
if (isDirectRun) {
  runCli().catch((err) => {
    console.error(err.message);
    process.exitCode = 1;
  });
}
