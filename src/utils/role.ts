import { ARIA_ROLES } from '../constants'

/**
 * Find the first recognized role in an ASCII whitespace-separated list of role tokens.
 *
 * @param value - Value of the `role` attribute.
 * @param roles - Role names to recognize. Defaults to `ARIA_ROLES`.
 * @returns The first matching role, or `undefined` when no role matches.
 */
export function getEffectiveRole(
  value: string,
  roles: readonly string[] = ARIA_ROLES,
): string | undefined {
  return value.split(/[\t\n\f\r ]+/).find(role => roles.includes(role))
}
