/**
 * Migration Verification Script
 * 
 * This script tests the migrated TypeScript validators to verify they work correctly.
 * 
 * INSTRUCTIONS TO RUN:
 * 
 * Option 1 - Using ts-node (if installed):
 *   npx ts-node test-migration.ts
 * 
 * Option 2 - Compile and run:
 *   npx tsc --project tsconfig.json
 *   node dist/test-migration.js
 * 
 * Option 3 - Using tsx (modern alternative):
 *   npx tsx test-migration.ts
 * 
 * Note: If you get import errors, try running from the project root and ensure
 * the src/lib/util files are accessible. Some validators may import from
 * sibling .js files that haven't been migrated yet.
 */

import isBoolean from './src/lib/isBoolean';
import isNumeric from './src/lib/isNumeric';
import isByteLength from './src/lib/isByteLength';
import isLength from './src/lib/isLength';
import isIMEI from './src/lib/isIMEI';
import isTime from './src/lib/isTime';
import isLatLong from './src/lib/isLatLong';
import isLocale from './src/lib/isLocale';
import isPostalCode from './src/lib/isPostalCode';
import isCurrency from './src/lib/isCurrency';
import isCreditCard from './src/lib/isCreditCard';
import isIdentityCard from './src/lib/isIdentityCard';
import isMobilePhone from './src/lib/isMobilePhone';

interface TestResult {
  name: string;
  passed: number;
  failed: number;
  errors: string[];
}

const results: TestResult = { name: 'Migration Tests', passed: 0, failed: 0, errors: [] };

function test(name: string, condition: boolean): void {
  if (condition) {
    results.passed++;
    console.log(`  ✓ ${name}`);
  } else {
    results.failed++;
    const err = `✗ ${name}`;
    results.errors.push(err);
    console.log(`  ${err}`);
  }
}

function testThrows(name: string, fn: () => void): void {
  try {
    fn();
    results.failed++;
    const err = `✗ ${name} (expected throw)`;
    results.errors.push(err);
    console.log(`  ${err}`);
  } catch {
    results.passed++;
    console.log(`  ✓ ${name}`);
  }
}

console.log('\n=== Testing isBoolean ===');
test('isBoolean("true") returns true', isBoolean('true') === true);
test('isBoolean("false") returns true', isBoolean('false') === true);
test('isBoolean("1") returns true', isBoolean('1') === true);
test('isBoolean("0") returns true', isBoolean('0') === true);
test('isBoolean("yes") returns false (strict)', isBoolean('yes') === false);
test('isBoolean("yes", {loose:true}) returns true', isBoolean('yes', { loose: true }) === true);
test('isBoolean("no", {loose:true}) returns true', isBoolean('no', { loose: true }) === true);
test('isBoolean("invalid") returns false', isBoolean('invalid') === false);

console.log('\n=== Testing isNumeric ===');
test('isNumeric("123") returns true', isNumeric('123') === true);
test('isNumeric("+123") returns true', isNumeric('+123') === true);
test('isNumeric("-123") returns true', isNumeric('-123') === true);
test('isNumeric("12.34") returns true', isNumeric('12.34') === true);
test('isNumeric("12,34", {locale:"de-DE"}) returns true', isNumeric('12,34', { locale: 'de-DE' }) === true);
test('isNumeric("12.34", {no_symbols:true}) returns false', isNumeric('12.34', { no_symbols: true }) === false);
test('isNumeric("abc") returns false', isNumeric('abc') === false);

console.log('\n=== Testing isByteLength ===');
test('isByteLength("hello", {min:1, max:10}) returns true', isByteLength('hello', { min: 1, max: 10 }) === true);
test('isByteLength("hello", {min:10}) returns false', isByteLength('hello', { min: 10 }) === false);
test('isByteLength("a", 1) backwards compat min only', isByteLength('a', 1) === true);
test('isByteLength("ab", 1, 2) backwards compat min/max', isByteLength('ab', 1, 2) === true);
test('isByteLength("hello", {max:3}) returns false', isByteLength('hello', { max: 3 }) === false);

console.log('\n=== Testing isLength ===');
test('isLength("hello", {min:1, max:10}) returns true', isLength('hello', { min: 1, max: 10 }) === true);
test('isLength("hello", {min:10}) returns false', isLength('hello', { min: 10 }) === false);
test('isLength("abc", 1, 5) backwards compat', isLength('abc', 1, 5) === true);
test('isLength("hello", {discreteLengths:[3,5,7]}) returns true', isLength('hello', { discreteLengths: [3, 5, 7] }) === true);
test('isLength("hi", {discreteLengths:[3,5,7]}) returns false', isLength('hi', { discreteLengths: [3, 5, 7] }) === false);

console.log('\n=== Testing isIMEI ===');
test('isIMEI("123456789012345") returns true (valid IMEI)', isIMEI('356938035643809') === true);
test('isIMEI("123456789012345", {allow_hyphens:true})', isIMEI('35-693803-564380-9', { allow_hyphens: true }) === true);
test('isIMEI("12-345678-901234-5") without allow_hyphens returns false', isIMEI('12-345678-901234-5') === false);
test('isIMEI("abc") returns false', isIMEI('abc') === false);

console.log('\n=== Testing isTime ===');
test('isTime("14:30") returns true', isTime('14:30') === true);
test('isTime("14:30:45") returns true', isTime('14:30:45') === true);
test('isTime("14:30:45", {mode:"withSeconds"}) returns true', isTime('14:30:45', { mode: 'withSeconds' }) === true);
test('isTime("14:30", {mode:"withSeconds"}) returns false', isTime('14:30', { mode: 'withSeconds' }) === false);
test('isTime("02:30 PM", {hourFormat:"hour12"}) returns true', isTime('02:30 PM', { hourFormat: 'hour12' }) === true);
test('isTime("25:00") returns false', isTime('25:00') === false);
test('isTime("14:30:45", {mode:"withOptionalSeconds"}) returns true', isTime('14:30:45', { mode: 'withOptionalSeconds' }) === true);

console.log('\n=== Testing isLatLong ===');
test('isLatLong("40.7128,-74.0060") returns true', isLatLong('40.7128,-74.0060') === true);
test('isLatLong("(40.7128,-74.0060)") returns true', isLatLong('(40.7128,-74.0060)') === true);
test('isLatLong("40.7128, -74.0060") returns true', isLatLong('40.7128, -74.0060') === true);
test('isLatLong("91,0") returns false (invalid lat)', isLatLong('91,0') === false);
test('isLatLong("0,181") returns false (invalid long)', isLatLong('0,181') === false);
test('isLatLong("40°42\'46\"N, 74°00\'22\"W", {checkDMS:true}) returns true', isLatLong('40°42\'46"N, 74°00\'22"W', { checkDMS: true }) === true);

console.log('\n=== Testing isLocale ===');
test('isLocale("en-US") returns true', isLocale('en-US') === true);
test('isLocale("zh-Hant-TW") returns true', isLocale('zh-Hant-TW') === true);
test('isLocale("en") returns true', isLocale('en') === true);
test('isLocale("en-US-POSIX") returns true', isLocale('en-US-POSIX') === true);
test('isLocale("invalid!locale") returns false', isLocale('invalid!locale') === false);
test('isLocale("x-private-tag") returns true', isLocale('x-private-tag') === true);

console.log('\n=== Testing isPostalCode ===');
test('isPostalCode("12345", "US") returns true', isPostalCode('12345', 'US') === true);
test('isPostalCode("12345-6789", "US") returns true', isPostalCode('12345-6789', 'US') === true);
test('isPostalCode("SW1A 1AA", "GB") returns true', isPostalCode('SW1A 1AA', 'GB') === true);
test('isPostalCode("75001", "FR") returns true', isPostalCode('75001', 'FR') === true);
test('isPostalCode("ABC", "US") returns false', isPostalCode('ABC', 'US') === false);
test('isPostalCode("12345", "any") returns true (valid in US)', isPostalCode('12345', 'any') === true);
testThrows('isPostalCode throws on invalid locale', () => isPostalCode('12345', 'INVALID'));

console.log('\n=== Testing isCurrency ===');
test('isCurrency("$10.50") returns true', isCurrency('$10.50') === true);
test('isCurrency("$1,000.00") returns true', isCurrency('$1,000.00') === true);
test('isCurrency("10.50") returns true (no symbol)', isCurrency('10.50') === true);
test('isCurrency("€10,50", {symbol:"€", decimal_separator:","}) returns true', isCurrency('€10,50', { symbol: '€', decimal_separator: ',' }) === true);
test('isCurrency("-$10.50") returns true', isCurrency('-$10.50') === true);
test('isCurrency("($10.50)", {parens_for_negatives:true}) returns true', isCurrency('($10.50)', { parens_for_negatives: true }) === true);
test('isCurrency("abc") returns false', isCurrency('abc') === false);

console.log('\n=== Testing isCreditCard ===');
test('isCreditCard("4111111111111111") returns true (Visa)', isCreditCard('4111111111111111') === true);
test('isCreditCard("378282246310005") returns true (Amex)', isCreditCard('378282246310005') === true);
test('isCreditCard("5555555555554444") returns true (Mastercard)', isCreditCard('5555555555554444') === true);
test('isCreditCard("4111111111111111", {provider:"visa"}) returns true', isCreditCard('4111111111111111', { provider: 'visa' }) === true);
test('isCreditCard("378282246310005", {provider:"visa"}) returns false', isCreditCard('378282246310005', { provider: 'visa' }) === false);
test('isCreditCard("4111111111111111", {provider:"amex"}) returns false', isCreditCard('4111111111111111', { provider: 'amex' }) === false);
test('isCreditCard("1234567890123456") returns false', isCreditCard('1234567890123456') === false);

console.log('\n=== Testing isIdentityCard ===');
test('isIdentityCard("12345678Z", "ES") returns true', isIdentityCard('12345678Z', 'ES') === true);
test('isIdentityCard("123456789012345", "PL") returns true', isIdentityCard('123456789012345', 'PL') === true);
test('isIdentityCard("12345678", "ar-TN") returns true', isIdentityCard('12345678', 'ar-TN') === true);
test('isIdentityCard("invalid", "ES") returns false', isIdentityCard('invalid', 'ES') === false);
test('isIdentityCard("12345678Z", "any") returns true', isIdentityCard('12345678Z', 'any') === true);
testThrows('isIdentityCard throws on invalid locale', () => isIdentityCard('12345', 'INVALID' as 'any'));

console.log('\n=== Testing isMobilePhone ===');
test('isMobilePhone("+14155552671", "en-US") returns true', isMobilePhone('+14155552671', 'en-US') === true);
test('isMobilePhone("4155552671", "en-US") returns true', isMobilePhone('4155552671', 'en-US') === true);
test('isMobilePhone("447911123456", "en-GB") returns true', isMobilePhone('447911123456', 'en-GB') === true);
test('isMobilePhone("1234567890", "en-US") returns false', isMobilePhone('1234567890', 'en-US') === false);
test('isMobilePhone("+14155552671", ["en-US", "en-GB"]) returns true', isMobilePhone('+14155552671', ['en-US', 'en-GB']) === true);
test('isMobilePhone("+14155552671", "any") returns true', isMobilePhone('+14155552671', 'any') === true);
test('isMobilePhone("+1234567890", {strictMode:true}) returns false (no +)', isMobilePhone('1234567890', 'en-US', { strictMode: true }) === false);

console.log('\n=== Summary ===');
console.log(`Passed: ${results.passed}`);
console.log(`Failed: ${results.failed}`);
if (results.errors.length > 0) {
  console.log('\nErrors:');
  results.errors.forEach(e => console.log(`  ${e}`));
}

if (results.failed === 0) {
  console.log('\n✓ All migration tests passed!');
  process.exit(0);
} else {
  console.log('\n✗ Some tests failed');
  process.exit(1);
}
