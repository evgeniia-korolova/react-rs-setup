export function normalizeSearchQuery(query: string): string {
  return query
    .trim()
    .toLowerCase()
    .replaceAll(/(^|[\s-])(\p{L})/gu, (_, separator, letter) => {
      return separator + letter.toUpperCase();
    });
}
