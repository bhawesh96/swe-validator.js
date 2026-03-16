import merge from './util/merge';

interface DateOptions {
  format?: string;
  delimiters?: string[];
  strictMode?: boolean;
}

const default_date_options: DateOptions = {
  format: 'YYYY/MM/DD',
  delimiters: ['/', '-'],
  strictMode: false,
};

function isValidFormat(format: string): boolean {
  return /(^(y{4}|y{2})[.\/-](m{1,2})[.\/-](d{1,2})$)|(^(m{1,2})[.\/-](d{1,2})[.\/-]((y{4}|y{2})$))|(^(d{1,2})[.\/-](m{1,2})[.\/-]((y{4}|y{2})$))/gi.test(format);
}

function zip(date: string[], format: string[]): [string | undefined, string | undefined][] {
  const zippedArr: [string | undefined, string | undefined][] = [];
  const len = Math.max(date.length, format.length);

  for (let i = 0; i < len; i++) {
    zippedArr.push([date[i], format[i]]);
  }

  return zippedArr;
}

export default function isDate(input: unknown, options?: DateOptions | string): boolean {
  let opts: DateOptions;
  if (typeof options === 'string') { // Allow backward compatibility for old format isDate(input [, format])
    opts = merge({ format: options }, default_date_options as Record<string, unknown>) as DateOptions;
  } else {
    opts = merge(options as Record<string, unknown> | undefined, default_date_options as Record<string, unknown>) as DateOptions;
  }
  if (typeof input === 'string' && isValidFormat(opts.format as string)) {
    if (opts.strictMode && input.length !== (opts.format as string).length) return false;
    const formatDelimiter = (opts.delimiters as string[])
      .find((delimiter: string) => (opts.format as string).indexOf(delimiter) !== -1);
    const dateDelimiter = opts.strictMode
      ? formatDelimiter
      : (opts.delimiters as string[]).find((delimiter: string) => input.indexOf(delimiter) !== -1);
    const dateAndFormat = zip(
      input.split(dateDelimiter as string),
      (opts.format as string).toLowerCase().split(formatDelimiter as string)
    );
    const dateObj: Record<string, string> = {};

    for (const [dateWord, formatWord] of dateAndFormat) {
      if (!dateWord || !formatWord || dateWord.length !== formatWord.length) {
        return false;
      }

      dateObj[formatWord.charAt(0)] = dateWord;
    }

    let fullYear = dateObj.y;

    // Check if the year starts with a hyphen
    if (fullYear.startsWith('-')) {
      return false; // Hyphen before year is not allowed
    }

    if (dateObj.y.length === 2) {
      const parsedYear = parseInt(dateObj.y, 10);

      if (isNaN(parsedYear)) {
        return false;
      }

      const currentYearLastTwoDigits = new Date().getFullYear() % 100;

      if (parsedYear < currentYearLastTwoDigits) {
        fullYear = `20${dateObj.y}`;
      } else {
        fullYear = `19${dateObj.y}`;
      }
    }

    let month = dateObj.m;

    if (dateObj.m.length === 1) {
      month = `0${dateObj.m}`;
    }

    let day = dateObj.d;

    if (dateObj.d.length === 1) {
      day = `0${dateObj.d}`;
    }

    return new Date(`${fullYear}-${month}-${day}T00:00:00.000Z`).getUTCDate() === +dateObj.d;
  }

  if (!opts.strictMode) {
    return Object.prototype.toString.call(input) === '[object Date]' && isFinite(input as number);
  }

  return false;
}
