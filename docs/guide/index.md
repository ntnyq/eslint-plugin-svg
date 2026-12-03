# Guide

## Install

::: code-group

```shell [npm]
npm i eslint-plugin-svg -D
```

```shell [yarn]
yarn add eslint-plugin-svg -D
```

```shell [pnpm]
pnpm add eslint-plugin-svg -D
```

:::

## Basic Usage

Highly recommended to use `eslint.config.mjs` as config file.

```ts [eslint.config.mjs] twoslash
import pluginSVG from 'eslint-plugin-svg'

export default [
  // Other configs...
  ...pluginSVG.configs.recommended,
]
```

### The recommended preset

The `recommended` config enables a subset of [the rules](/rules/) that should be most useful to most users.

Additional presets are available for stricter or targeted checks:

- `strict`: stricter checks for cleanup-oriented workflows.
- `security`: security-focused checks (scripts, handlers, data URLs, unsafe hrefs, and DOCTYPE declarations).
- `a11y`: accessibility-focused checks for text alternatives and roles.

These are static lint checks, not an SVG sanitizer. The security preset does not fully interpret CSS, scripts, external resources, or browser behavior; do not use a clean lint result as proof that untrusted SVG is safe to embed.

```ts [eslint.config.mjs] twoslash
import pluginSVG from 'eslint-plugin-svg'

export default [
  // Base checks
  ...pluginSVG.configs.recommended,

  // Optional layers
  ...pluginSVG.configs.security,
  ...pluginSVG.configs.a11y,
]
```

## Advanced Usage

Override/add specific rules configurations.

_See also: [http://eslint.org/docs/user-guide/configuring](http://eslint.org/docs/user-guide/configuring)_.

```ts [eslint.config.mjs] twoslash
// @noErrors
import pluginSVG from 'eslint-plugin-svg'
import * as parserSVG from 'svg-eslint-parser'

export default [
  // other configs
  {
    // config name
    name: 'svg/rules',

    // files to include
    files: ['**/*.svg'],

    // use eslint-plugin-svg
    plugins: {
      svg: pluginSVG,
    },

    // use svg-eslint-parser
    languageOptions: {
      parser: parserSVG,
    },

    // rules to enable
    rules: {
      'svg/no-deprecated': 'error',
      'svg/no-empty-container': 'error',
      'svg/no-empty-desc': 'error',
      'svg/no-empty-text': 'error',
      'svg/no-empty-title': 'error',
    },
  },
]
```
