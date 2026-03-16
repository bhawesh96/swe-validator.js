import assertString from './util/assertString';

export default function toInt(str: string, radix?: number): number {
  assertString(str);
  return parseInt(str, radix !== undefined ? radix : 10);
}
