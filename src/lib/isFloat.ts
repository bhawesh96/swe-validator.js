import assertString from './util/assertString';
import isNullOrUndefined from './util/nullUndefinedCheck';
import { decimal } from './alpha';

interface FloatOptions {
  min?: number;
  max?: number;
  lt?: number;
  gt?: number;
  locale?: string;
}

type DecimalLocale = keyof typeof decimal;

function getDecimalChar(locale?: string): string {
  if (locale && locale in decimal) {
    return decimal[locale as DecimalLocale];
  }
  return '.';
}

export default function isFloat(str: string, options?: FloatOptions): boolean {
  assertString(str);
  const opts = options || {};
  const float = new RegExp(`^(?:[-+])?(?:[0-9]+)?(?:\\${getDecimalChar(opts.locale)}[0-9]*)?(?:[eE][\\+\\-]?(?:[0-9]+))?$`);
  if (str === '' || str === '.' || str === ',' || str === '-' || str === '+') {
    return false;
  }
  const value = parseFloat(str.replace(',', '.'));
  return float.test(str) &&
    (!opts.hasOwnProperty('min') || isNullOrUndefined(opts.min) || value >= (opts.min as number)) &&
    (!opts.hasOwnProperty('max') || isNullOrUndefined(opts.max) || value <= (opts.max as number)) &&
    (!opts.hasOwnProperty('lt') || isNullOrUndefined(opts.lt) || value < (opts.lt as number)) &&
    (!opts.hasOwnProperty('gt') || isNullOrUndefined(opts.gt) || value > (opts.gt as number));
}

export const locales: string[] = Object.keys(decimal);
