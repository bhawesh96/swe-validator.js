import assertString from './util/assertString';

export default function matches(str: string, pattern: string | RegExp, modifiers?: string): boolean {
  assertString(str);
  let patternToUse: RegExp;
  if (Object.prototype.toString.call(pattern) !== '[object RegExp]') {
    patternToUse = new RegExp(pattern as string, modifiers);
  } else {
    patternToUse = pattern as RegExp;
  }
  return !!str.match(patternToUse);
}
