import assertString from './util/assertString';
import { decimal } from './alpha';

interface IsNumericOptions {
  no_symbols?: boolean;
  locale?: string;
}

const numericNoSymbols: RegExp = /^[0-9]+$/;

function getDecimalChar(locale?: string): string {
  if (locale && locale in decimal) {
    return decimal[locale as keyof typeof decimal];
  }
  return '.';
}

export default function isNumeric(str: string, options?: IsNumericOptions): boolean {
  assertString(str);
  if (options && options.no_symbols) {
    return numericNoSymbols.test(str);
  }
  const decimalChar = getDecimalChar(options?.locale);
  return (new RegExp(`^[+-]?([0-9]*[${decimalChar}])?[0-9]+$`)).test(str);
}
