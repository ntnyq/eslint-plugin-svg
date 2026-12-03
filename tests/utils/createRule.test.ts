import { Linter } from 'eslint'
import * as parser from 'svg-eslint-parser'
import { describe, expect, expectTypeOf, it } from 'vitest'
import { createESLintRule } from '../../src/utils/createRule'
import type { AST } from '../../src/types'

describe('createESLintRule', () => {
  it('exposes SVG comments through sourceCode when requested', () => {
    const rule = createESLintRule<[], 'comment'>({
      name: 'test-comments',
      meta: {
        type: 'problem',
        docs: { description: 'test' },
        schema: [],
        messages: { comment: 'Found a comment' },
      },
      defaultOptions: [],
      create({ report, sourceCode }) {
        return {
          Comment(node) {
            const first = sourceCode.getFirstToken(node)
            const last = sourceCode.getLastToken(node)
            const comment = sourceCode.getFirstToken(node, {
              includeComments: true,
              filter(token) {
                expectTypeOf(token).toEqualTypeOf<
                  AST.AnyToken | AST.ESLintComment
                >()

                return token.type === 'Block'
              },
            })

            expectTypeOf(first).toEqualTypeOf<AST.AnyToken | null>()
            expectTypeOf(last).toEqualTypeOf<AST.AnyToken | null>()
            expectTypeOf(comment).toEqualTypeOf<
              AST.AnyToken | AST.ESLintComment | null
            >()
            expect(first).toBeNull()
            expect(last).toBeNull()
            expect(comment).toBe(sourceCode.getAllComments()[0])
            expect(comment?.type).toBe('Block')
            expect(sourceCode.parserServices.isSVG).toBe(true)

            report({ node, messageId: 'comment' })
          },
        }
      },
    })

    const messages = new Linter().verify(
      '<svg><!-- comment --></svg>',
      [
        {
          files: ['**/*.svg'],
          languageOptions: { parser },
          plugins: { test: { rules: { comments: rule } } },
          rules: { 'test/comments': 'error' },
        },
      ],
      { filename: 'test.svg' },
    )

    expect(messages.map(message => message.messageId)).toEqual(['comment'])
  })

  it('exposes and merges top-level defaults without depending on ESLint default merging', () => {
    const received: unknown[] = []
    const defaults = {
      nested: { first: true, second: true },
      values: ['default'],
    }
    const rule = createESLintRule<
      [{ nested?: { first?: boolean; second?: boolean }; values?: string[] }],
      'invalid'
    >({
      name: 'test-defaults',
      meta: {
        type: 'problem',
        docs: { description: 'test' },
        schema: [{ type: 'object' }],
        messages: { invalid: 'invalid' },
      },
      defaultOptions: [defaults],
      create(_context, options) {
        received.push(options)

        return {}
      },
    })

    expect(rule.meta?.defaultOptions).toEqual([defaults])
    // Remove metadata to exercise our fallback used by ESLint versions before 9.15.
    const legacyRule = {
      ...rule,
      meta: { ...rule.meta, defaultOptions: undefined },
    }
    const config: Linter.Config = {
      files: ['**/*.svg'],
      languageOptions: { parser },
      plugins: { test: { rules: { defaults: legacyRule } } },
      rules: {
        'test/defaults': ['error', { nested: { first: false }, values: [] }],
      },
    }
    const linter = new Linter()

    expect(linter.verify('<svg/>', [config], { filename: 'test.svg' })).toEqual(
      [],
    )
    expect(
      linter.verify(
        '<svg/>',
        [{ ...config, rules: { 'test/defaults': 'error' } }],
        { filename: 'test.svg' },
      ),
    ).toEqual([])
    expect(received).toEqual([
      [{ nested: { first: false, second: true }, values: [] }],
      [defaults],
    ])
    expect(defaults).toEqual({
      nested: { first: true, second: true },
      values: ['default'],
    })
  })
})
