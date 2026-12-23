export const NOT_FOUND = 'NOT_FOUND';

export function createDocDto({ title, repoUrl, summary, updatedAt } = {}) {
  return {
    title: title || NOT_FOUND,
    repoUrl: repoUrl || NOT_FOUND,
    summary: summary || NOT_FOUND,
    updatedAt: updatedAt || NOT_FOUND,
  };
}
