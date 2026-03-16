/**
 * Build RegExp object from an array
 * of multiple/multi-line regexp parts
 *
 * @param parts - Array of regex string parts
 * @param flags - RegExp flags
 * @return RegExp object
 */
export default function multilineRegexp(parts: string[], flags?: string): RegExp {
  const regexpAsStringLiteral = parts.join('');

  return new RegExp(regexpAsStringLiteral, flags);
}
