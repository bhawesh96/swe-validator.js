import merge from './util/merge';

interface IsTimeOptions {
  hourFormat?: 'hour24' | 'hour12';
  mode?: 'default' | 'withSeconds' | 'withOptionalSeconds';
}

const default_time_options: IsTimeOptions = {
  hourFormat: 'hour24',
  mode: 'default',
};

const formats: Record<string, Record<string, RegExp>> = {
  hour24: {
    default: /^([01]?[0-9]|2[0-3]):([0-5][0-9])$/,
    withSeconds: /^([01]?[0-9]|2[0-3]):([0-5][0-9]):([0-5][0-9])$/,
    withOptionalSeconds: /^([01]?[0-9]|2[0-3]):([0-5][0-9])(?::([0-5][0-9]))?$/,
  },
  hour12: {
    default: /^(0?[1-9]|1[0-2]):([0-5][0-9]) (A|P)M$/,
    withSeconds: /^(0?[1-9]|1[0-2]):([0-5][0-9]):([0-5][0-9]) (A|P)M$/,
    withOptionalSeconds: /^(0?[1-9]|1[0-2]):([0-5][0-9])(?::([0-5][0-9]))? (A|P)M$/,
  },
};

export default function isTime(input: string, options?: IsTimeOptions): boolean {
  const opts = merge(options as Record<string, unknown> | undefined, default_time_options as Record<string, unknown>) as IsTimeOptions;
  if (typeof input !== 'string') return false;
  return formats[opts.hourFormat as string][opts.mode as string].test(input);
}
