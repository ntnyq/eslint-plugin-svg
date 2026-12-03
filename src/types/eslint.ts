import type { JSONSchema4 } from 'json-schema'
import type { SourceCode, SVGNodeOrToken } from './sourceCode'
import type { AST } from './svg'

/**
 * Text edit produced by a rule fixer.
 */
export type Fix = {
  /**
   * source range to mutate
   */
  range: AST.Range
  /**
   * replacement text
   */
  text: string
}

/**
 * Metadata for a named rule, with required documentation.
 */
export interface NamedCreateRuleMeta<
  TMessageIds extends string,
  TDocs = unknown,
> extends Omit<RuleMetaData<TMessageIds, TDocs>, 'docs'> {
  /**
   * documentation metadata merged into rule meta
   */
  docs: RuleMetaDataDocs & TDocs
}

/**
 * Diagnostic reported by an SVG rule.
 */
export type ReportDescriptor<TMessageIds extends string> =
  ReportDescriptorWithSuggestion<TMessageIds>
    & (ReportDescriptorLocOnly | ReportDescriptorNodeOptionalLoc)

/**
 * Message and autofix fields shared by SVG diagnostics.
 */
export type ReportDescriptorBase<TMessageIds extends string> = {
  /**
   * message key in `meta.messages`
   */
  readonly messageId: TMessageIds
  /**
   * placeholder values for message interpolation
   */
  readonly data?: ReportDescriptorMessageData
  /**
   * autofix callback
   */
  readonly fix?: ReportFixer
}

/**
 * Diagnostic location supplied directly as a position or range.
 */
export type ReportDescriptorLocOnly = {
  /**
   * explicit report location
   */
  loc: Readonly<AST.Position> | Readonly<AST.SourceLocation>
}

/**
 * Values used to interpolate rule messages and suggestions.
 */
export type ReportDescriptorMessageData = Readonly<Record<string, unknown>>

/**
 * Diagnostic anchored to an SVG node, with an optional location override.
 */
export type ReportDescriptorNodeOptionalLoc = {
  /**
   * node to report
   */
  readonly node: AST.AnyNode
  /**
   * optional explicit location override
   */
  readonly loc?: Readonly<AST.Position> | Readonly<AST.SourceLocation>
}

/**
 * Common diagnostic fields with optional editor suggestions.
 */
export interface ReportDescriptorWithSuggestion<
  TMessageIds extends string,
> extends ReportDescriptorBase<TMessageIds> {
  /**
   * quick-fix suggestions
   */
  readonly suggest?: readonly SuggestionReportDescriptor<TMessageIds>[]
}

/**
 * Suggested text edit identified by a rule message ID or an inline description.
 */
type SuggestionReportDescriptor<TMessageIds extends string> = {
  /**
   * Callback that produces the suggested edit.
   */
  readonly fix: ReportFixer
  /**
   * Values used to interpolate the suggestion message.
   */
  readonly data?: ReportDescriptorMessageData
} & (
  | {
      /**
       * Inline description shown for the suggestion.
       */
      readonly desc: string
      /**
       * Message ID omitted for an inline description.
       */
      readonly messageId?: never
    }
  | {
      /**
       * Key of the suggestion message in the rule metadata.
       */
      readonly messageId: TMessageIds
      /**
       * Inline description omitted for a message ID.
       */
      readonly desc?: never
    }
)

/**
 * Callback that returns an edit, a collection of edits, or no edit.
 */
export type ReportFixer = (fixer: RuleFixer) => Fix | Iterable<Fix> | null

/**
 * ESLint context specialized for an SVG rule's options and diagnostics.
 */
export interface RuleContext<
  TMessageIds extends string,
  TOptions extends readonly unknown[] = [],
> {
  /**
   * filename exposed by ESLint, including processor virtual filenames
   */
  readonly filename: string
  /**
   * rule id
   */
  id: string
  /**
   * normalized options
   */
  options: TOptions
  /**
   * source code and SVG parser services
   */
  readonly sourceCode: SourceCode
  /**
   * emit lint report
   */
  report(descriptor: ReportDescriptor<TMessageIds>): void
  /**
   * ESLint settings
   */
  settings: {
    /**
     * Settings specific to SVG rules.
     */
    svg?: SVGSettings
    /**
     * Settings contributed by other plugins.
     */
    [name: string]: unknown
  }
}

/**
 * Rule callback and defaults used to build an ESLint rule module.
 */
export interface RuleCreateAndOptions<
  TOptions extends readonly unknown[],
  TMessageIds extends string,
> {
  /**
   * default options used by the rule
   */
  defaultOptions: Readonly<TOptions>
  /**
   * rule create callback
   */
  create: (
    context: Readonly<RuleContext<TMessageIds, TOptions>>,
    optionsWithDefault: Readonly<TOptions>,
  ) => RuleListener
}

/**
 * Builds text edits for SVG syntax elements and source ranges.
 */
export type RuleFixer = {
  /**
   * Insert text immediately after a syntax element.
   */
  insertTextAfter(nodeOrToken: SVGNodeOrToken, text: string): Fix

  /**
   * Insert text at the end of a source range.
   */
  insertTextAfterRange(range: AST.Range, text: string): Fix

  /**
   * Insert text immediately before a syntax element.
   */
  insertTextBefore(nodeOrToken: SVGNodeOrToken, text: string): Fix

  /**
   * Insert text at the start of a source range.
   */
  insertTextBeforeRange(range: AST.Range, text: string): Fix

  /**
   * Remove the text covered by a syntax element.
   */
  remove(nodeOrToken: SVGNodeOrToken): Fix

  /**
   * Remove the text covered by a source range.
   */
  removeRange(range: AST.Range): Fix

  /**
   * Replace the text covered by a syntax element.
   */
  replaceText(nodeOrToken: SVGNodeOrToken, text: string): Fix

  /**
   * Replace the text covered by a source range.
   */
  replaceTextRange(range: AST.Range, text: string): Fix
}

/**
 * Entry and exit callbacks for SVG nodes and ESLint selectors.
 */
export interface RuleListener extends AST.SVGRuleListener {
  /**
   * Optional callback for a custom ESLint selector.
   */
  [key: string]: ((node: never) => void) | undefined
}

/**
 * Metadata supplied to the rule factory.
 */
export interface RuleMetaData<TMessageIds extends string, TDocs = unknown> {
  /**
   * message templates keyed by message ID
   */
  messages: Record<TMessageIds, string>
  /**
   * option schema
   */
  schema: JSONSchema4 | readonly JSONSchema4[]
  /**
   * rule category
   */
  type: 'layout' | 'problem' | 'suggestion'
  /**
   * deprecated flag
   */
  deprecated?: boolean
  /**
   * docs metadata
   */
  docs?: RuleMetaDataDocs & TDocs
  /**
   * autofix capability
   */
  fixable?: 'code' | 'whitespace'
  /**
   * has suggestions flag
   */
  hasSuggestions?: boolean
  /**
   * replacement rule ids
   */
  replacedBy?: readonly string[]
}

/**
 * Documentation metadata for an SVG rule.
 */
export interface RuleMetaDataDocs {
  /**
   * rule description
   */
  description: string
  /**
   * optional category
   */
  category?: string
  /**
   * whether recommended
   */
  recommended?: boolean
  /**
   * docs page URL
   */
  url?: string
}

/**
 * Rule definition with metadata and option defaults.
 */
export interface RuleWithMeta<
  TOptions extends readonly unknown[],
  TMessageIds extends string,
  TDocs = unknown,
> extends RuleCreateAndOptions<TOptions, TMessageIds> {
  /**
   * metadata and docs
   */
  meta: RuleMetaData<TMessageIds, TDocs>
}

/**
 * Named rule definition used to generate its documentation URL.
 */
export interface RuleWithMetaAndName<
  TOptions extends readonly unknown[],
  TMessageIds extends string,
  TDocs = unknown,
> extends RuleCreateAndOptions<TOptions, TMessageIds> {
  /**
   * metadata and docs with name
   */
  meta: NamedCreateRuleMeta<TMessageIds, TDocs>
  /**
   * canonical rule name
   */
  name: string
}

/**
 * Plugin settings available under `settings.svg`.
 */
type SVGSettings = {
  /**
   * optional indentation size
   */
  indent?: number
}
