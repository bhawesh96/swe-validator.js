import merge from './util/merge';
import assertString from './util/assertString';
import includes from './util/includesArray';
import { decimal } from './alpha';

type DecimalLocale = keyof typeof decimal;

interface DecimalOptions {
  force_decimal?: boolean;
  decimal_digits?: string;
  locale?: string;
}

function getDecimalChar(locale?: string): string {
  if (locale && locale in decimal) {
    return decimal[locale as DecimalLocale];
  }
  return '.';
}

function decimalRegExp(options: DecimalOptions): RegExp {
  const regExp = new RegExp(`^[-+]?([0-9]+)?(\\${getDecimalChar(options.locale)}[0-9]{${options.decimal_digits}})${options.force_decimal ? '' : '?'}$`);
  return regExp;
}

const default_decimal_options: DecimalOptions = {
  force_decimal: false,
  decimal_digits: '1,',
  locale: 'en-US',
};

const blacklist = ['', '-', '+'];

export default function isDecimal(str: string, options?: DecimalOptions): boolean {
  assertString(str);
  const opts = merge(options as Record<string, unknown> | undefined, default_decimal_options as Record<string, unknown>) as DecimalOptions;
  if (opts.locale && opts.locale in decimal) {
    return !includes(blacklist, str.replace(/ /g, '')) && decimalRegExp(opts).test(str);
  }
  throw new Error(`Invalid locale '${opts.locale}'`);
}
