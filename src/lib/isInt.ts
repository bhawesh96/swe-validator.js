import assertString from './util/assertString';
import isNullOrUndefined from './util/nullUndefinedCheck';

interface IsIntOptions {
  allow_leading_zeroes?: boolean;
  min?: number;
  max?: number;
  lt?: number;
  gt?: number;
}

const int: RegExp = /^(?:[-+]?(?:0|[1-9][0-9]*))$/;
const intLeadingZeroes: RegExp = /^[-+]?[0-9]+$/;

export default function isInt(str: string, options?: IsIntOptions): boolean {
  assertString(str);
  options = options || {};

  // Get the regex to use for testing, based on whether
  // leading zeroes are allowed or not.
  const regex = options.allow_leading_zeroes === false ? int : intLeadingZeroes;

  // Check min/max/lt/gt
  const minCheckPassed = (!options.hasOwnProperty('min') || isNullOrUndefined(options.min) || str >= String(options.min));
  const maxCheckPassed = (!options.hasOwnProperty('max') || isNullOrUndefined(options.max) || str <= String(options.max));
  const ltCheckPassed = (!options.hasOwnProperty('lt') || isNullOrUndefined(options.lt) || str < String(options.lt));
  const gtCheckPassed = (!options.hasOwnProperty('gt') || isNullOrUndefined(options.gt) || str > String(options.gt));

  return regex.test(str) && minCheckPassed && maxCheckPassed && ltCheckPassed && gtCheckPassed;
}
