// gate E2E fixture — intentionally subtle async issue for the adversarial gate to catch
export async function getActiveModels(cache, discover) {
  // BUG: fire-and-forget refresh — returns possibly-stale cache without awaiting discovery
  if (cache.isEmpty()) {
    discover(); // missing await — race: caller gets empty snapshot
  }
  return cache.list();
}
