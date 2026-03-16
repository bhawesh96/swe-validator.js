const includes = <T>(arr: T[], val: T): boolean => arr.some((arrVal: T): boolean => val === arrVal);

export default includes;
