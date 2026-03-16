import assertString from './util/assertString';

interface IsByteLengthOptions {
  min?: number;
  max?: number;
}

/* eslint-disable prefer-rest-params */
export default function isByteLength(str: string, options?: IsByteLengthOptions | number, max?: number): boolean {
  assertString(str);
  let min: number;
  let maxVal: number | undefined;

  if (typeof options === 'object') {
    min = options.min || 0;
    maxVal = options.max;
  } else { // backwards compatibility: isByteLength(str, min [, max])
    min = options as number || 0;
    maxVal = max;
  }

  const len = encodeURI(str).split(/%..|./).length - 1;
  return len >= min && (typeof maxVal === 'undefined' || len <= maxVal);
}
