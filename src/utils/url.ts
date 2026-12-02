/**
 * Trim leading and trailing C0 control characters and spaces, then remove ASCII
 * tabs and line breaks throughout the value.
 *
 * @param value - URL string before whitespace normalization.
 * @returns The normalized URL string.
 */
export function normalizeUrl(value: string): string {
  let start = 0
  let end = value.length

  while (start < end && value.codePointAt(start)! <= 0x20) {
    start++
  }

  while (end > start && value.codePointAt(end - 1)! <= 0x20) {
    end--
  }

  return value.slice(start, end).replace(/[\t\n\r]/g, '')
}
