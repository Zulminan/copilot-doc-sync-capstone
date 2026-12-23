export function createMockFetcher(payload = {}) {
  return async () => payload;
}
