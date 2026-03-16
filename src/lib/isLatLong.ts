import assertString from './util/assertString';
import merge from './util/merge';
import includes from './util/includesString';

interface IsLatLongOptions {
  checkDMS?: boolean;
}

const lat: RegExp = /^\(?[+-]?(90(\.0+)?|[1-8]?\d(\.\d+)?)$/;
const long: RegExp = /^\s?[+-]?(180(\.0+)?|1[0-7]\d(\.\d+)?|\d{1,2}(\.\d+)?)\)?$/;

const latDMS: RegExp = /^(([1-8]?\d)\D+([1-5]?\d|60)\D+([1-5]?\d|60)(\.\d+)?|90\D+0\D+0)\D+[NSns]?$/i;
const longDMS: RegExp = /^\s*([1-7]?\d{1,2}\D+([1-5]?\d|60)\D+([1-5]?\d|60)(\.\d+)?|180\D+0\D+0)\D+[EWew]?$/i;

const defaultLatLongOptions: IsLatLongOptions = {
  checkDMS: false,
};

export default function isLatLong(str: string, options?: IsLatLongOptions): boolean {
  assertString(str);
  const opts = merge(options as Record<string, unknown> | undefined, defaultLatLongOptions as Record<string, unknown>) as IsLatLongOptions;

  if (!includes(str, ',')) return false;
  const pair = str.split(',');
  if ((pair[0].startsWith('(') && !pair[1].endsWith(')'))
    || (pair[1].endsWith(')') && !pair[0].startsWith('('))) return false;

  if (opts.checkDMS) {
    return latDMS.test(pair[0]) && longDMS.test(pair[1]);
  }
  return lat.test(pair[0]) && long.test(pair[1]);
}
