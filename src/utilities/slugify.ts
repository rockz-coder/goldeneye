/**
 * Goldeneye: turns a title into a clean URL slug.
 * "Land – Premium (Purbachal)" → "land-premium-purbachal"
 * Dashes, spaces and symbols become one hyphen; accents are removed.
 */
export const toSlug = (value: unknown): string | undefined => {
  if (typeof value !== 'string' || !value.trim()) return undefined
  return value
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
