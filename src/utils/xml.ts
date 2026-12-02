import type { AST } from '../types'

const XML_ENTITIES: Record<string, string> = {
  amp: '&',
  apos: "'",
  gt: '>',
  lt: '<',
  quot: '"',
}

/**
 * Decode predefined XML entities and valid numeric character references in one pass.
 * Document-defined entities and invalid references remain unchanged.
 *
 * @param value - Raw XML text containing possible references.
 * @returns The text with supported references decoded.
 */
export function decodeXmlReferences(value: string): string {
  return value.replace(
    /&(#x[\da-f]+|#\d+|amp|apos|gt|lt|quot);/gi,
    (match: string, reference: string) => {
      if (!reference.startsWith('#')) {
        return XML_ENTITIES[reference] ?? match
      }

      const codePoint = reference.startsWith('#x')
        ? Number.parseInt(reference.slice(2), 16)
        : Number(reference.slice(1))

      if (
        codePoint === 9
        || codePoint === 10
        || codePoint === 13
        || (codePoint >= 0x20 && codePoint <= 0xd7ff)
        || (codePoint >= 0xe000 && codePoint <= 0xfffd)
        || (codePoint >= 0x10000 && codePoint <= 0x10ffff)
      ) {
        return String.fromCodePoint(codePoint)
      }

      return match
    },
  )
}

/**
 * Normalize literal XML attribute whitespace to spaces before decoding references.
 * A CRLF pair counts as one space, and whitespace produced by references is preserved.
 *
 * @param value - Raw XML attribute value.
 * @returns The normalized and decoded attribute value.
 */
export function decodeXmlAttribute(value: string): string {
  return decodeXmlReferences(
    value.replace(/\r\n?/g, '\n').replace(/[\t\n]/g, ' '),
  )
}

/**
 * Find the immediate parent of an AST node when the parent is an element.
 *
 * @param node - AST node whose parent is inspected.
 * @returns The parent element, or `undefined` if the parent is absent or has another node type.
 */
export function getParentElement(
  node: AST.AnyNode,
): AST.ElementNode | undefined {
  const parent = (node as AST.AnyNode & { parent?: AST.AnyNode }).parent

  return parent?.type === 'Element' ? parent : undefined
}

/**
 * Read and decode the first attribute whose key exactly matches the given name.
 *
 * @param node - Element whose attributes are searched.
 * @param name - Attribute name, including its namespace prefix when present.
 * @returns The decoded attribute value, or an empty string if the attribute has no value or is absent.
 */
export function getAttributeValue(node: AST.ElementNode, name: string): string {
  return decodeXmlAttribute(
    node.attributes.find(attribute => attribute.key?.value === name)?.value
      ?.value ?? '',
  )
}

/**
 * Resolve a namespace from the closest declaration on the element or its ancestors.
 *
 * @param node - Element at which to start the namespace lookup.
 * @param prefix - Namespace prefix, or an empty string for the default namespace.
 * @returns The decoded namespace URI, an empty string for an empty declaration,
 * or `undefined` when no declaration is found.
 */
export function resolveNamespace(
  node: AST.ElementNode,
  prefix: string,
): string | undefined {
  const name = prefix ? `xmlns:${prefix}` : 'xmlns'
  let current: AST.ElementNode | undefined = node

  while (current) {
    const attribute = current.attributes.find(
      attribute => attribute.key?.value === name,
    )

    if (attribute) {
      return decodeXmlAttribute(attribute.value?.value ?? '')
    }

    current = getParentElement(current)
  }

  return undefined
}

/**
 * Resolve the name used to identify an SVG element.
 *
 * @param node - Element whose name and in-scope namespace are inspected.
 * @returns The local name in the SVG namespace, the original name when no namespace
 * declaration is found, or `null` when the declared namespace is outside SVG.
 */
export function getSvgElementName(node: AST.ElementNode): string | null {
  const separator = node.name.indexOf(':')
  const prefix = separator === -1 ? '' : node.name.slice(0, separator)
  const namespace = resolveNamespace(node, prefix)

  if (namespace === undefined) {
    return node.name
  }

  return namespace === 'http://www.w3.org/2000/svg'
    ? node.name.slice(separator + 1)
    : null
}

/**
 * Recognize unprefixed `href` and XLink `href`, including aliases bound to the XLink
 * namespace and the conventional `xlink` prefix when it is undeclared.
 *
 * @param node - Attribute whose key and namespace are inspected.
 * @returns `true` when the attribute is recognized as an `href` reference.
 */
export function isHrefAttribute(node: AST.AttributeNode): boolean {
  if (!node.key) {
    return false
  }

  if (node.key.value === 'href') {
    return true
  }

  const [prefix, name] = node.key.value.split(':')
  const parent = getParentElement(node)

  if (name !== 'href' || !parent) {
    return false
  }

  const namespace = resolveNamespace(parent, prefix)

  return (
    namespace === 'http://www.w3.org/1999/xlink'
    || (prefix === 'xlink' && namespace === undefined)
  )
}
