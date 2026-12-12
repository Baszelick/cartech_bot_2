/** Omit absent values while preserving explicit null, false and zero. */
export function definedValues(values) {
    return Object.fromEntries(Object.entries(values).filter(([, value]) => value !== undefined));
}
