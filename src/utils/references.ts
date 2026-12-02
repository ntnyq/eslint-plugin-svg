import { getCssUrls } from './css'
import { normalizeUrl } from './url'
import {
  decodeXmlAttribute,
  getAttributeValue,
  getParentElement,
  getSvgElementName,
  isHrefAttribute,
} from './xml'
import type { AST } from '../types'

export interface LocalReference {
  /**
   * Attribute containing the reference.
   */
  attribute: AST.AttributeNode
  /**
   * Decoded document-local target ID.
   */
  id: string
}

/**
 * SVG presentation attributes that can contain CSS url() references.
 */
const URL_ATTRIBUTES = new Set([
  'clip-path',
  'color-profile',
  'cursor',
  'fill',
  'filter',
  'marker',
  'marker-end',
  'marker-mid',
  'marker-start',
  'mask',
  'stroke',
])

/**
 * ARIA attributes whose values are whitespace-separated lists of element IDs.
 */
const IDREF_ATTRIBUTES = new Set(['aria-labelledby', 'aria-describedby'])

/**
 * SVG elements with a modern, unprefixed href attribute.
 */
export const SVG_HREF_ELEMENTS = new Set([
  'a',
  'animate',
  'animateMotion',
  'animateTransform',
  'discard',
  'feImage',
  'filter',
  'image',
  'linearGradient',
  'mpath',
  'pattern',
  'radialGradient',
  'script',
  'set',
  'textPath',
  'use',
])

/**
 * Legacy SVG elements that use xlink:href for references.
 */
const LEGACY_XLINK_ELEMENTS = new Set([
  'altGlyph',
  'animateColor',
  'color-profile',
  'cursor',
  'font-face-uri',
  'glyphRef',
  'tref',
])

/**
 * UTF-8 decoder for percent-encoded fragments that preserves a leading BOM.
 */
const fragmentDecoder = new TextDecoder('utf-8', { ignoreBOM: true })

/**
 * Extract the element ID from a fragment-only URL using UTF-8 percent-decoding.
 * Malformed percent escapes remain literal, and invalid UTF-8 becomes replacement characters.
 *
 * @param value - Candidate URL before normalization.
 * @returns The decoded ID, or `undefined` for other URLs, empty fragments, or view specifications.
 */
function getFragmentId(value: string): string | undefined {
  value = normalizeUrl(value)

  if (!value.startsWith('#') || value.length === 1) {
    return undefined
  }

  // URL percent-decoding leaves malformed percent escapes literal and uses
  // replacement characters for malformed UTF-8, rather than throwing.
  const id = value
    .slice(1)
    .replace(/(?:%[\da-f]{2})+/gi, encoded =>
      fragmentDecoder.decode(
        Uint8Array.from(encoded.matchAll(/%([\da-f]{2})/gi), match =>
          Number.parseInt(match[1]!, 16),
        ),
      ),
    )

  return /^(?:(?:svgView|xpointer)\(|(?:xywh|t)=)/.test(id) ? undefined : id
}

/**
 * Check whether an XML base declaration can change where fragment links resolve.
 *
 * @param node - Element at which to start checking for `xml:base`.
 * @returns `true` if the element or an ancestor has a nonempty decoded `xml:base` value.
 */
function hasXmlBase(node: AST.ElementNode): boolean {
  let current: AST.ElementNode | undefined = node

  while (current) {
    if (getAttributeValue(current, 'xml:base')) {
      return true
    }

    current = getParentElement(current)
  }

  return false
}

/**
 * Extract document-local IDs from supported SVG links, presentation attribute
 * `url()` values, and ARIA ID reference lists.
 *
 * @param node - Element whose attributes are inspected.
 * @returns Attribute and ID pairs in source order, deduplicated within each attribute.
 * Elements in an explicitly declared foreign namespace yield an empty array.
 */
export function getLocalReferences(node: AST.ElementNode): LocalReference[] {
  const elementName = getSvgElementName(node)

  if (elementName === null) {
    return []
  }

  const references: LocalReference[] = []
  const hasHref =
    SVG_HREF_ELEMENTS.has(elementName)
    && node.attributes.some(attribute => attribute.key?.value === 'href')

  for (const attribute of node.attributes) {
    if (!attribute.key || !attribute.value) {
      continue
    }

    const name = attribute.key.value
    const value = decodeXmlAttribute(attribute.value.value)
    let ids: string[] = []

    if (IDREF_ATTRIBUTES.has(name)) {
      ids = value.split(/[\t\n\r ]+/).filter(Boolean)
    } else if (isHrefAttribute(attribute)) {
      if (
        !SVG_HREF_ELEMENTS.has(elementName)
        && (name === 'href' || !LEGACY_XLINK_ELEMENTS.has(elementName))
      ) {
        continue
      }

      if ((hasHref && name !== 'href') || hasXmlBase(node)) {
        continue
      }

      const id = getFragmentId(value)

      if (id) {
        ids.push(id)
      }
    } else if (URL_ATTRIBUTES.has(name)) {
      for (const url of getCssUrls(value)) {
        const id = getFragmentId(url)

        if (id) {
          ids.push(id)
        }
      }
    }

    for (const id of new Set(ids)) {
      references.push({ attribute, id })
    }
  }

  return references
}
