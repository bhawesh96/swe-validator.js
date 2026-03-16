import assertString from './util/assertString';
import toFloat from './toFloat';

export default function isDivisibleBy(str: string, num: string | number): boolean {
  assertString(str);
  return toFloat(str) % parseInt(num as string, 10) === 0;
}
