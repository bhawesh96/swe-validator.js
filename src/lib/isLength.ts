import assertString from './util/assertString';

interface IsLengthOptions {
  min?: number;
  max?: number;
  discreteLengths?: number[];
}

/* eslint-disable prefer-rest-params */
export default function isLength(str: string, options?: IsLengthOptions | number, max?: number): boolean {
  assertString(str);
  let min: number;
  let maxVal: number | undefined;

  if (typeof options === 'object') {
    min = options.min || 0;
    maxVal = options.max;
  } else { // backwards compatibility: isLength(str, min [, max])
    min = options as number || 0;
    maxVal = max;
  }

  const presentationSequences = str.match(/[^\uFE0F\uFE0E][\uFE0F\uFE0E]/g) || [];
  const surrogatePairs = str.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g) || [];
  const len = str.length - presentationSequences.length - surrogatePairs.length;
  const isInsideRange = len >= min && (typeof maxVal === 'undefined' || len <= maxVal);

  if (isInsideRange && typeof options === 'object' && Array.isArray(options.discreteLengths)) {
    return options.discreteLengths.some(discreteLen => discreteLen === len);
  }

  return isInsideRange;
}
