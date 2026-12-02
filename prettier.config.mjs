// @ts-check

import { defineConfig } from '@ntnyq/prettier-config'

export default defineConfig({
  overrides: [
    {
      files: ['**/*.html'],
      options: {
        singleAttributePerLine: false,
      },
    },
    {
      files: ['**/*.{css,scss}'],
      options: {
        singleQuote: false,
      },
    },
    // The ESLint Markdown processor makes the Prettier rule default to Babel.
    {
      files: ['**/*.md'],
      options: {
        parser: 'markdown',
      },
    },
  ],
})
