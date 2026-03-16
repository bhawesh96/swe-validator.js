import isFloat from './isFloat';

type IsFloatFn = (str: unknown) => boolean;
const isFloatTyped: IsFloatFn = isFloat as IsFloatFn;

export default function toFloat(str: string): number {
  if (!isFloatTyped(str)) return NaN;

  return parseFloat(str);
}
