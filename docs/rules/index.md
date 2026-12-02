---
sidebarDepth: 0
---

# Rules

📦 Config presets enabled in.\
✅ `recommended` preset.\
🔒 `strict` preset.\
🛡️ `security` preset.\
♿ `a11y` preset.\
🔧 Automatically fixable by the [`--fix` CLI option](https://eslint.org/docs/user-guide/command-line-interface#--fix).\
💡 Manually fixable by [editor suggestions](https://eslint.org/docs/developer-guide/working-with-rules#providing-suggestions).

| Name                                                                | Description                               | ✅  | 🔒  | 🛡️  | ♿  | 🔧  | 💡  |
| :------------------------------------------------------------------ | :---------------------------------------- | :-: | :-: | :-: | :-: | :-: | :-: |
| [no-empty-title](/rules/no-empty-title)                             | Disallow empty **title** element          | ✅  | 🔒  |     | ♿  |     |     |
| [no-empty-desc](/rules/no-empty-desc)                               | Disallow empty **desc** element           | ✅  | 🔒  |     | ♿  |     |     |
| [no-empty-text](/rules/no-empty-text)                               | Disallow empty **text** element           | ✅  | 🔒  |     | ♿  |     |     |
| [no-empty-container](/rules/no-empty-container)                     | Disallow empty container element          |     | 🔒  |     |     |     |     |
| [no-empty-groups](/rules/no-empty-groups)                           | Disallow empty **g** element              |     |     |     |     |     |     |
| [no-base64-data-url](/rules/no-base64-data-url)                     | Disallow base64 data URLs in attributes   |     |     | ✅  |     |     |     |
| [no-inline-styles](/rules/no-inline-styles)                         | Disallow inline **style** attribute       |     | 🔒  |     |     |     |     |
| [no-event-handlers](/rules/no-event-handlers)                       | Disallow inline event handlers            |     | 🔒  | 🛡️  |     |     |     |
| [no-script-tags](/rules/no-script-tags)                             | Disallow **script** elements              | ✅  | 🔒  | 🛡️  |     |     |     |
| [require-viewbox](/rules/require-viewbox)                           | Require **viewBox** on svg elements       | ✅  | 🔒  |     |     |     |     |
| [no-deprecated](/rules/no-deprecated)                               | Disallow deprecated elements              | ✅  | 🔒  |     |     |     |     |
| [no-doctype](/rules/no-doctype)                                     | Disallow doctype                          | ✅  | 🔒  | 🛡️  |     | ✅  |     |
| [no-duplicate-ids](/rules/no-duplicate-ids)                         | Disallow duplicate **id** attributes      | ✅  | 🔒  |     |     |     |     |
| [no-elements](/rules/no-elements)                                   | Disallow elements by name                 |     |     |     |     |     |     |
| [no-comments](/rules/no-comments)                                   | Disallow comments in SVG files            |     |     |     |     |     |     |
| [no-invalid-role](/rules/no-invalid-role)                           | Disallow invalid value of role attribute  | ✅  | 🔒  |     | ♿  |     |     |
| [no-discouraged-role](/rules/no-discouraged-role)                   | Disallow discouraged role value in SVG    |     |     |     | ♿  |     |     |
| [no-unsafe-href](/rules/no-unsafe-href)                             | Disallow unsafe href and xlink:href URLs  |     |     | 🛡️  |     |     |     |
| [require-accessible-name](/rules/require-accessible-name)           | Require an accessible name for key SVGs   |     |     |     | ♿  |     |     |
| [no-unknown-elements](/rules/no-unknown-elements)                   | Disallow non-standard SVG elements        | ✅  | 🔒  |     |     |     |     |
| [no-unresolved-references](/rules/no-unresolved-references)         | Disallow unresolved local references      | ✅  | 🔒  |     |     |     |     |
| [no-invalid-reference-targets](/rules/no-invalid-reference-targets) | Disallow invalid reference target types   | ✅  | 🔒  |     |     |     |     |
| [no-unknown-attributes](/rules/no-unknown-attributes)               | Disallow unknown SVG attributes           |     | 🔒  |     |     |     | 💡  |
| [no-invalid-path-data](/rules/no-invalid-path-data)                 | Disallow invalid SVG path data            | ✅  | 🔒  |     |     |     |     |
| [prefer-href](/rules/prefer-href)                                   | Prefer href over XLink href               |     |     |     |     | ✅  |     |
| [require-xmlns](/rules/require-xmlns)                               | Require SVG namespace on standalone roots |     |     |     |     |     |     |
| [prefer-current-color](/rules/prefer-current-color)                 | Prefer currentColor over hardcoded colors |     |     |     |     |     |     |
