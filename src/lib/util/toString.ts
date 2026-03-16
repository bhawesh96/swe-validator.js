export default function toString(input: unknown): string {
  if (typeof input === 'object' && input !== null) {
    if (typeof (input as { toString?: () => string }).toString === 'function') {
      input = (input as { toString: () => string }).toString();
    } else {
      input = '[object Object]';
    }
  } else if (input === null || typeof input === 'undefined' || (isNaN(input as number) && !(input as string).length)) {
    input = '';
  }
  return String(input);
}
