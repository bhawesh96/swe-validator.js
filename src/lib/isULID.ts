import assertString from './util/assertString';

const ulidRegex: RegExp = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/i;

export default function isULID(str: string): boolean {
  assertString(str);
  return ulidRegex.test(str);
}
