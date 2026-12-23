export async function fetchRepoMetadata(repoSlug, fetcher, token = process.env.GITHUB_TOKEN) {
  if (!repoSlug || typeof fetcher !== 'function') {
    return null;
  }
  return fetcher(repoSlug, { hasToken: Boolean(token) });
}
