import { createDocDto } from '../../src/dto.js';
import { escapeInline, redact, safeUrl } from '../../src/sanitize.js';
import { fetchRepoMetadata } from './github-client.js';
import { writeLfFile } from './local-files.js';

export function renderProjectDocs(dto) {
  const safeTitle = escapeInline(dto.title);
  const safeSummary = escapeInline(dto.summary);
  const safeUrlValue = safeUrl(dto.repoUrl);
  const safeUpdated = escapeInline(dto.updatedAt);

  const raw = [
    '# Project Docs',
    '',
    `- **Title:** ${safeTitle}`,
    `- **Repository:** ${safeUrlValue}`,
    `- **Summary:** ${safeSummary}`,
    `- **Last Synced:** ${safeUpdated}`,
    '',
  ].join('\n');

  return redact(raw);
}

export async function syncDocs({ repoSlug, outputPath, fetcher, env = process.env }) {
  const rawMeta = (await fetchRepoMetadata(repoSlug, fetcher, env.GITHUB_TOKEN)) || {};
  const dto = createDocDto(rawMeta);
  const markdown = renderProjectDocs(dto);
  await writeLfFile(outputPath, markdown);
  return { markdown, dto };
}
