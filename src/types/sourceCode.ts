import type { AST } from './svg'

/**
 * ESLint source text, parser services, and token queries for an SVG document.
 */
export interface SourceCode extends Pick<
  AST.SVGSourceCode,
  | 'ast'
  | 'getIndexFromLoc'
  | 'getLines'
  | 'getLocFromIndex'
  | 'hasBOM'
  | 'lines'
  | 'parserServices'
  | 'text'
  | 'visitorKeys'
> {
  /**
   * Find the first matching token within a node.
   */
  getFirstToken: TokenCursor<[node: AST.AnyNode]>

  /**
   * Read matching tokens starting at the beginning of a node.
   */
  getFirstTokens: TokensCursor<[node: AST.AnyNode]>

  /**
   * Find the last matching token within a node.
   */
  getLastToken: TokenCursor<[node: AST.AnyNode]>

  /**
   * Read matching tokens from the end of a node, returned in source order.
   */
  getLastTokens: TokensCursor<[node: AST.AnyNode]>

  /**
   * Find the next matching token after a syntax element.
   */
  getTokenAfter: TokenCursor<[node: SVGNodeOrToken]>

  /**
   * Find the previous matching token before a syntax element.
   */
  getTokenBefore: TokenCursor<[node: SVGNodeOrToken]>

  /**
   * Read matching tokens after a syntax element.
   */
  getTokensAfter: TokensCursor<[node: SVGNodeOrToken]>

  /**
   * Read matching tokens before a syntax element in source order.
   */
  getTokensBefore: TokensCursor<[node: SVGNodeOrToken]>

  /**
   * Read tokens between two syntax elements, with optional numeric padding or filters.
   */
  getTokensBetween: TokensCursor<[left: SVGNodeOrToken, right: SVGNodeOrToken]>

  /**
   * Check whether a comment lies between two syntax elements.
   */
  commentsExistBetween(left: SVGNodeOrToken, right: SVGNodeOrToken): boolean

  /**
   * Return all ESLint comments in the source.
   */
  getAllComments(): AST.ESLintComment[]

  /**
   * Return comments immediately following a syntax element.
   */
  getCommentsAfter(nodeOrToken: SVGNodeOrToken): AST.ESLintComment[]

  /**
   * Return comments immediately preceding a syntax element.
   */
  getCommentsBefore(nodeOrToken: SVGNodeOrToken): AST.ESLintComment[]

  /**
   * Return comments within a node's range.
   */
  getCommentsInside(node: AST.AnyNode): AST.ESLintComment[]

  /**
   * Find the innermost AST node containing the given source index.
   */
  getNodeByRangeIndex(index: number): AST.AnyNode | null

  /**
   * Check for whitespace between two syntax elements in either order.
   */
  isSpaceBetween(first: SVGNodeOrToken, second: SVGNodeOrToken): boolean

  /**
   * Find the first matching token between two syntax elements.
   */
  getFirstTokenBetween: TokenCursor<
    [left: SVGNodeOrToken, right: SVGNodeOrToken]
  >

  /**
   * Read matching tokens starting just after the left syntax element.
   */
  getFirstTokensBetween: TokensCursor<
    [left: SVGNodeOrToken, right: SVGNodeOrToken]
  >

  /**
   * Find the last matching token between two syntax elements.
   */
  getLastTokenBetween: TokenCursor<
    [left: SVGNodeOrToken, right: SVGNodeOrToken]
  >

  /**
   * Read matching tokens backwards from the right syntax element and return them in source order.
   */
  getLastTokensBetween: TokensCursor<
    [left: SVGNodeOrToken, right: SVGNodeOrToken]
  >

  /**
   * Read the full source or a syntax element's text with optional character padding.
   */
  getText(
    node?: SVGNodeOrToken,
    beforeCount?: number,
    afterCount?: number,
  ): string

  /**
   * Find the token or included comment starting exactly at the given offset.
   */
  getTokenByRangeStart<IncludeComments extends boolean = false>(
    offset: number,
    options?: {
      /**
       * Include comments when looking for a token at the offset.
       */
      includeComments?: IncludeComments
    },
  ): CursorToken<IncludeComments> | null

  /**
   * Read tokens in a node, with optional token counts before and after it.
   */
  getTokens(
    node: AST.AnyNode,
    beforeCount?: number,
    afterCount?: number,
  ): AST.AnyToken[]

  /**
   * Read tokens in a node using cursor options for limits, filters, and comments.
   */
  getTokens<IncludeComments extends boolean = false>(
    node: AST.AnyNode,
    options: CursorOptions<IncludeComments, 'count'>,
  ): CursorToken<IncludeComments>[]
}

/**
 * SVG AST node, token, or comment recognized by ESLint source queries.
 */
export type SVGNodeOrToken = AST.AnyNode | AST.AnyToken | AST.ESLintComment

/**
 * Token yielded by a cursor, including ESLint comments when enabled.
 */
type CursorToken<IncludeComments extends boolean> =
  | AST.AnyToken
  | (IncludeComments extends true ? AST.ESLintComment : never)

/**
 * Cursor options supplied as a number, a token predicate, or an options object.
 */
type CursorOptions<
  IncludeComments extends boolean,
  Limit extends 'count' | 'skip',
> =
  | number
  | (Partial<Record<Limit, number>> & {
      /**
       * include comments in traversal
       */
      includeComments?: IncludeComments
      /**
       * predicate used to filter tokens and any included comments
       */
      filter?: (token: CursorToken<IncludeComments>) => boolean
    })
  | ((token: AST.AnyToken) => boolean)

/**
 * Query for one matching token, with optional skipping and filtering.
 */
type TokenCursor<Nodes extends SVGNodeOrToken[]> = <
  IncludeComments extends boolean = false,
>(
  ...args: [...Nodes, options?: CursorOptions<IncludeComments, 'skip'>]
) => CursorToken<IncludeComments> | null

/**
 * Query for matching tokens in source order, with optional limits and filtering.
 */
type TokensCursor<Nodes extends SVGNodeOrToken[]> = <
  IncludeComments extends boolean = false,
>(
  ...args: [...Nodes, options?: CursorOptions<IncludeComments, 'count'>]
) => CursorToken<IncludeComments>[]
