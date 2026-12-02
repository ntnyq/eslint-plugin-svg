import { deepMerge, isObjectNotArray } from './merge'
import type { Rule } from 'eslint'
import type {
  RuleContext,
  RuleListener,
  RuleWithMeta,
  RuleWithMetaAndName,
} from '../types/eslint'

export interface PluginDocs {
  /**
   * whether this rule is part of the recommended preset
   */
  recommended?: boolean
}

/**
 * Build an ESLint rule module that merges runtime options with defaults by position.
 * Object values at the same position are merged recursively.
 *
 * @template TOptions - Tuple of rule options.
 * @template TMessageIds - Union of message IDs the rule can report.
 * @param rule - Rule definition.
 * @param rule.create - Callback that receives the context and merged options.
 * @param rule.defaultOptions - Defaults for each option position.
 * @param rule.meta - Metadata to expose to ESLint.
 * @returns The rule module with its default options exposed in metadata.
 */
function createRule<
  TOptions extends readonly unknown[],
  TMessageIds extends string,
>({
  create,
  defaultOptions,
  meta,
}: Readonly<RuleWithMeta<TOptions, TMessageIds, PluginDocs>>): Rule.RuleModule {
  const resolvedDefaultOptions = [...defaultOptions]

  return {
    create: ((
      context: Readonly<RuleContext<TMessageIds, TOptions>>,
    ): RuleListener => {
      const optionsCount = Math.max(
        context.options.length,
        defaultOptions.length,
      )
      const optionsWithDefault = Array.from(
        { length: optionsCount },
        (_, i) => {
          /* v8 ignore start */
          if (
            isObjectNotArray(context.options[i])
            && isObjectNotArray(resolvedDefaultOptions[i])
          ) {
            return deepMerge(resolvedDefaultOptions[i], context.options[i])
          }

          return context.options[i] ?? resolvedDefaultOptions[i]
          /* v8 ignore stop */
        },
      ) as unknown as TOptions

      return create(context, optionsWithDefault)
    }) as unknown as Rule.RuleModule['create'],
    meta: {
      ...meta,
      defaultOptions: resolvedDefaultOptions,
    },
  }
}

/**
 * Build a factory for rules whose documentation URLs are derived from their names.
 *
 * @param urlCreator - Callback that maps a rule name to its documentation URL.
 * @returns A factory that adds the generated URL to each named rule's metadata.
 */
function RuleCreator(urlCreator: (name: string) => string) {
  return function createNamedRule<
    TOptions extends readonly unknown[],
    TMessageIds extends string,
  >({
    name,
    meta,
    ...rule
  }: Readonly<
    RuleWithMetaAndName<TOptions, TMessageIds, PluginDocs>
  >): Rule.RuleModule {
    return createRule<TOptions, TMessageIds>({
      meta: {
        ...meta,
        docs: {
          ...meta.docs,
          url: urlCreator(name),
        },
      },
      ...rule,
    })
  }
}

/**
 * Create an SVG lint rule with merged defaults and a documentation URL based on its name.
 *
 * @template TOptions - Tuple of rule options.
 * @template TMessageIds - Union of message IDs the rule can report.
 * @param definition - Named SVG rule definition.
 * @param definition.name - Rule name used to build its documentation URL.
 * @param definition.meta - Rule metadata with documentation details.
 * @param definition.create - Callback that receives the context and merged options.
 * @param definition.defaultOptions - Defaults for each option position.
 * @returns The ESLint rule module with the plugin's documentation URL.
 */
export const createESLintRule: <
  TOptions extends readonly unknown[],
  TMessageIds extends string,
>({
  name,
  meta,
  ...rule
}: Readonly<
  RuleWithMetaAndName<TOptions, TMessageIds, PluginDocs>
>) => Rule.RuleModule = RuleCreator(
  ruleName => `https://eslint-plugin-svg.ntnyq.com/rules/${ruleName}.html`,
)
