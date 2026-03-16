import assertString from './util/assertString';
import toString from './util/toString';

type IsInOptions = unknown[];

interface HasOwnProperty {
  hasOwnProperty(key: string): boolean;
}

interface HasIndexOf {
  indexOf(searchElement: unknown): number;
}

export default function isIn(str: string, options: unknown): boolean {
  assertString(str);
  let i: string;
  if (Array.isArray(options)) {
    const array: string[] = [];
    for (i in options) {
      // https://github.com/gotwarlost/istanbul/blob/master/ignoring-code-for-coverage.md#ignoring-code-for-coverage-purposes
      // istanbul ignore else
      if ((options as unknown[]).hasOwnProperty(i)) {
        array[parseInt(i, 10)] = toString((options as unknown[])[parseInt(i, 10)]);
      }
    }
    return array.indexOf(str) >= 0;
  } else if (typeof options === 'object' && options !== null && (options as HasOwnProperty).hasOwnProperty) {
    return (options as HasOwnProperty).hasOwnProperty(str);
  } else if (options && typeof (options as HasIndexOf).indexOf === 'function') {
    return (options as HasIndexOf).indexOf(str) >= 0;
  }
  return false;
}
