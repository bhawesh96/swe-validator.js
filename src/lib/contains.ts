import assertString from './util/assertString';
import toString from './util/toString';

interface ContainsOptions {
  ignoreCase?: boolean;
  minOccurrences?: number;
}

const defaultContainsOptions: ContainsOptions = {
  ignoreCase: false,
  minOccurrences: 1,
};

export default function contains(str: string, elem: unknown, options?: ContainsOptions): boolean {
  assertString(str);
  const opts: ContainsOptions = {
    ...defaultContainsOptions,
    ...options,
  };

  if (opts.ignoreCase) {
    return str.toLowerCase().split(toString(elem).toLowerCase()).length > (opts.minOccurrences as number);
  }

  return str.split(toString(elem)).length > (opts.minOccurrences as number);
}
