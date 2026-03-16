import assertString from './util/assertString';

interface MACAddressOptions {
  eui?: 48 | 64 | '48' | '64';
  no_colons?: boolean;
  no_separators?: boolean;
}

const macAddress48: RegExp = /^(?:[0-9a-fA-F]{2}([-:\s]))([0-9a-fA-F]{2}\1){4}([0-9a-fA-F]{2})$/;
const macAddress48NoSeparators: RegExp = /^([0-9a-fA-F]){12}$/;
const macAddress48WithDots: RegExp = /^([0-9a-fA-F]{4}\.){2}([0-9a-fA-F]{4})$/;
const macAddress64: RegExp = /^(?:[0-9a-fA-F]{2}([-:\s]))([0-9a-fA-F]{2}\1){6}([0-9a-fA-F]{2})$/;
const macAddress64NoSeparators: RegExp = /^([0-9a-fA-F]){16}$/;
const macAddress64WithDots: RegExp = /^([0-9a-fA-F]{4}\.){3}([0-9a-fA-F]{4})$/;

export default function isMACAddress(str: string, options?: MACAddressOptions): boolean {
  assertString(str);
  const euiStr = options?.eui !== undefined ? String(options.eui) : undefined;
  /**
   * @deprecated `no_colons` TODO: remove it in the next major
  */
  if (options?.no_colons || options?.no_separators) {
    if (euiStr === '48') {
      return macAddress48NoSeparators.test(str);
    }
    if (euiStr === '64') {
      return macAddress64NoSeparators.test(str);
    }
    return macAddress48NoSeparators.test(str) || macAddress64NoSeparators.test(str);
  }
  if (euiStr === '48') {
    return macAddress48.test(str) || macAddress48WithDots.test(str);
  }
  if (euiStr === '64') {
    return macAddress64.test(str) || macAddress64WithDots.test(str);
  }
  return isMACAddress(str, { eui: '48' }) || isMACAddress(str, { eui: '64' });
}
