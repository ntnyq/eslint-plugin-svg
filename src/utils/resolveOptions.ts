/**
 * Resolve a rule's single option value, using the default when the runtime value is falsy.
 *
 * @template T - Type of the rule's option value.
 * @param options - Runtime options supplied by ESLint.
 * @param defaultOptions - Fallback value for a missing or falsy runtime option.
 * @returns The first truthy runtime option or the default, which may be `undefined` if omitted.
 */
export function resolveOptions<T>(options?: [T], defaultOptions?: T) {
  /* v8 ignore next guard by eslint */
  return (options?.[0] || defaultOptions) as T
}
