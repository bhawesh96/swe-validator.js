import assertString from './util/assertString';
import merge from './util/merge';

interface IsEmptyOptions {
  ignore_whitespace?: boolean;
}

const default_is_empty_options: IsEmptyOptions = {
  ignore_whitespace: false,
};

export default function isEmpty(str: string, options?: IsEmptyOptions): boolean {
  assertString(str);
  const opts = merge(options as Record<string, unknown>, default_is_empty_options as Record<string, unknown>) as IsEmptyOptions;

  return (opts.ignore_whitespace ? str.trim().length : str.length) === 0;
}
