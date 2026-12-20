/**
 * Turns a tag route param back into the tag name. In the static export the
 * param can arrive encoded more than once ("mentor%25C3%25ADa"), which left
 * tags with accents or spaces rendering zero posts and a broken canonical.
 * Kept free of Node imports so client components (Header) can use it.
 */
export function decodeTagParam(param: string): string {
  let value = param;
  for (let i = 0; i < 3 && /%[0-9a-f]{2}/i.test(value); i++) {
    try {
      value = decodeURIComponent(value);
    } catch {
      break;
    }
  }
  return value.toLowerCase();
}

/** Path segment for a tag URL, encoded exactly once. */
export function encodeTagSegment(tag: string): string {
  return encodeURIComponent(tag.toLowerCase());
}
