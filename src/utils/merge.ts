/**
 * @copyright {@link https://github.com/eslint-stylistic/eslint-stylistic}
 */

type ObjectLike<T = unknown> = Record<string, T>

/**
 * Check whether a value is a non-null object other than an array.
 *
 * @param obj - Value to test.
 * @returns `true` when the value satisfies the object check.
 */
export function isObjectNotArray(obj: unknown): obj is ObjectLike {
  return typeof obj === 'object' && obj != null && !Array.isArray(obj)
}

/**
 * Merge the own enumerable string-keyed properties of two objects.
 * When both objects contain a key, merge two non-array objects recursively
 * or use the second value.
 *
 * @param first - Base object, which defaults to an empty object.
 * @param second - Object with values to add or override. Defaults to an empty object.
 * @returns A new object containing the merged properties.
 */
export function deepMerge(
  first: ObjectLike = {},
  second: ObjectLike = {},
): Record<string, unknown> {
  // get the unique set of keys across both objects
  const keys = new Set(Object.keys(first).concat(Object.keys(second)))

  // Define data properties so __proto__ cannot change the result's prototype.
  return Object.fromEntries(
    Array.from(keys, key => {
      const firstHasKey = Object.hasOwn(first, key)
      const secondHasKey = Object.hasOwn(second, key)
      const firstValue = first[key]
      const secondValue = second[key]

      if (firstHasKey && secondHasKey) {
        return [
          key,
          isObjectNotArray(firstValue) && isObjectNotArray(secondValue)
            ? deepMerge(firstValue, secondValue)
            : secondValue,
        ]
      }

      return [key, secondHasKey ? secondValue : firstValue]
    }),
  )
}
