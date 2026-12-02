# eslint-plugin-svg

[![CI](https://github.com/ntnyq/eslint-plugin-svg/workflows/CI/badge.svg)](https://github.com/ntnyq/eslint-plugin-svg/actions)
[![NPM VERSION](https://img.shields.io/npm/v/eslint-plugin-svg.svg)](https://www.npmjs.com/package/eslint-plugin-svg)
[![NPM DOWNLOADS](https://img.shields.io/npm/dy/eslint-plugin-svg.svg)](https://www.npmjs.com/package/eslint-plugin-svg)
[![LICENSE](https://img.shields.io/github/license/ntnyq/eslint-plugin-svg.svg)](https://github.com/ntnyq/eslint-plugin-svg/blob/main/LICENSE)

> Rules for consistent, readable and valid SVG files.

> [!CAUTION]
> Status: Work In Progress. Not ready for use.

## Install

```shell
npm install eslint-plugin-svg -D
```

```shell
yarn add eslint-plugin-svg -D
```

```shell
pnpm add eslint-plugin-svg -D
```

## Usage

Config in ESLint config files:

```ts
import pluginSVG from 'eslint-plugin-svg'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  // Other configs...
  ...pluginSVG.configs.recommended,
  // Optional extra layers
  ...pluginSVG.configs.security,
  ...pluginSVG.configs.a11y,
])
```

:apple: For advanced usage, please check [Advanced Usage](https://eslint-plugin-svg.ntnyq.com/guide/#advanced-usage).

## Rules

📦 Config presets enabled in.\
✅ `recommended` preset.\
🔒 `strict` preset.\
🛡️ `security` preset.\
♿ `a11y` preset.\
🔧 Automatically fixable by the [`--fix` CLI option](https://eslint.org/docs/user-guide/command-line-interface#--fix).\
💡 Manually fixable by [editor suggestions](https://eslint.org/docs/developer-guide/working-with-rules#providing-suggestions).

| Name                                                                                                   | Description                               | ✅  | 🔒  | 🛡️  | ♿  | 🔧  | 💡  |
| :----------------------------------------------------------------------------------------------------- | :---------------------------------------- | :-: | :-: | :-: | :-: | :-: | :-: |
| [no-empty-title](https://eslint-plugin-svg.ntnyq.com/rules/no-empty-title)                             | Disallow empty title element              | ✅  | ✅  |     | ✅  |     |     |
| [no-empty-desc](https://eslint-plugin-svg.ntnyq.com/rules/no-empty-desc)                               | Disallow empty desc element               | ✅  | ✅  |     | ✅  |     |     |
| [no-empty-text](https://eslint-plugin-svg.ntnyq.com/rules/no-empty-text)                               | Disallow empty text element               | ✅  | ✅  |     | ✅  |     |     |
| [no-empty-container](https://eslint-plugin-svg.ntnyq.com/rules/no-empty-container)                     | Disallow empty container element          |     | ✅  |     |     |     |     |
| [no-empty-groups](https://eslint-plugin-svg.ntnyq.com/rules/no-empty-groups)                           | Disallow empty g element                  |     |     |     |     |     |     |
| [no-base64-data-url](https://eslint-plugin-svg.ntnyq.com/rules/no-base64-data-url)                     | Disallow base64 data URLs in attributes   |     |     | ✅  |     |     |     |
| [no-inline-styles](https://eslint-plugin-svg.ntnyq.com/rules/no-inline-styles)                         | Disallow inline style attribute           |     | ✅  |     |     |     |     |
| [no-event-handlers](https://eslint-plugin-svg.ntnyq.com/rules/no-event-handlers)                       | Disallow inline event handlers            |     | ✅  | ✅  |     |     |     |
| [no-script-tags](https://eslint-plugin-svg.ntnyq.com/rules/no-script-tags)                             | Disallow script elements                  | ✅  | ✅  | ✅  |     |     |     |
| [require-viewbox](https://eslint-plugin-svg.ntnyq.com/rules/require-viewbox)                           | Require viewBox on svg elements           | ✅  | ✅  |     |     |     |     |
| [no-deprecated](https://eslint-plugin-svg.ntnyq.com/rules/no-deprecated)                               | Disallow deprecated elements              | ✅  | ✅  |     |     |     |     |
| [no-doctype](https://eslint-plugin-svg.ntnyq.com/rules/no-doctype)                                     | Disallow doctype                          | ✅  | ✅  | ✅  |     | ✅  |     |
| [no-duplicate-ids](https://eslint-plugin-svg.ntnyq.com/rules/no-duplicate-ids)                         | Disallow duplicate id attributes          | ✅  | ✅  |     |     |     |     |
| [no-elements](https://eslint-plugin-svg.ntnyq.com/rules/no-elements)                                   | Disallow elements by name                 |     |     |     |     |     |     |
| [no-comments](https://eslint-plugin-svg.ntnyq.com/rules/no-comments)                                   | Disallow comments in SVG files            |     |     |     |     |     |     |
| [no-invalid-role](https://eslint-plugin-svg.ntnyq.com/rules/no-invalid-role)                           | Disallow invalid value of role attribute  | ✅  | ✅  |     | ✅  |     |     |
| [no-discouraged-role](https://eslint-plugin-svg.ntnyq.com/rules/no-discouraged-role)                   | Disallow discouraged role value in SVG    |     |     |     | ✅  |     |     |
| [no-unsafe-href](https://eslint-plugin-svg.ntnyq.com/rules/no-unsafe-href)                             | Disallow unsafe href and xlink:href URLs  |     |     | ✅  |     |     |     |
| [require-accessible-name](https://eslint-plugin-svg.ntnyq.com/rules/require-accessible-name)           | Require an accessible name for key SVGs   |     |     |     | ✅  |     |     |
| [no-unknown-elements](https://eslint-plugin-svg.ntnyq.com/rules/no-unknown-elements)                   | Disallow non-standard SVG elements        | ✅  | ✅  |     |     |     |     |
| [no-unresolved-references](https://eslint-plugin-svg.ntnyq.com/rules/no-unresolved-references)         | Disallow unresolved local references      | ✅  | ✅  |     |     |     |     |
| [no-invalid-reference-targets](https://eslint-plugin-svg.ntnyq.com/rules/no-invalid-reference-targets) | Disallow invalid reference target types   | ✅  | ✅  |     |     |     |     |
| [no-unknown-attributes](https://eslint-plugin-svg.ntnyq.com/rules/no-unknown-attributes)               | Disallow unknown SVG attributes           |     | ✅  |     |     |     | 💡  |
| [no-invalid-path-data](https://eslint-plugin-svg.ntnyq.com/rules/no-invalid-path-data)                 | Disallow invalid SVG path data            | ✅  | ✅  |     |     |     |     |
| [prefer-href](https://eslint-plugin-svg.ntnyq.com/rules/prefer-href)                                   | Prefer href over XLink href               |     |     |     |     | ✅  |     |
| [require-xmlns](https://eslint-plugin-svg.ntnyq.com/rules/require-xmlns)                               | Require SVG namespace on standalone roots |     |     |     |     |     |     |
| [prefer-current-color](https://eslint-plugin-svg.ntnyq.com/rules/prefer-current-color)                 | Prefer currentColor over hardcoded colors |     |     |     |     |     |     |

## License

[MIT](./LICENSE) License © 2024-PRESENT [ntnyq](https://github.com/ntnyq)
