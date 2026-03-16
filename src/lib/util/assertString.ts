export default function assertString(input: unknown): void {
  if (input === undefined || input === null) throw new TypeError(`Expected a string but received a ${input}`);
  if ((input as object).constructor.name !== 'String') throw new TypeError(`Expected a string but received a ${(input as object).constructor.name}`);
}
