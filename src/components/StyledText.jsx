import React from 'react';
import { useSiteSettings } from '../context/SiteSettingsContext';

export const FONT_WEIGHT_VALUES = {
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
};

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

/**
 * Safe recursive inline token renderer (zero dangerouslySetInnerHTML):
 * Supports:
 *   - **ข้อความหนา** -> <strong>
 *   - [light]ข้อความบาง[/light] -> <span style={{ fontWeight: 300 }}>
 *   - [#2563EB]ข้อความมีสี[/color] -> <span style={{ color: '#2563EB' }}>
 */
export function renderStyledTokens(input, depth = 0) {
  const str = String(input ?? '');
  if (!str || depth > 4) return str;

  const pattern =
    /\*\*([\s\S]+?)\*\*|\[light\]([\s\S]+?)\[\/light\]|\[(#[0-9a-fA-F]{6})\]([\s\S]+?)\[\/color\]/g;

  const nodes = [];
  let lastIndex = 0;
  let match;
  let keyIdx = 0;

  while ((match = pattern.exec(str)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(str.slice(lastIndex, match.index));
    }

    if (match[1] !== undefined) {
      nodes.push(
        <strong key={`b-${depth}-${keyIdx++}`} style={{ fontWeight: 700 }}>
          {renderStyledTokens(match[1], depth + 1)}
        </strong>
      );
    } else if (match[2] !== undefined) {
      nodes.push(
        <span key={`l-${depth}-${keyIdx++}`} style={{ fontWeight: 300 }}>
          {renderStyledTokens(match[2], depth + 1)}
        </span>
      );
    } else if (match[3] !== undefined && match[4] !== undefined) {
      nodes.push(
        <span key={`c-${depth}-${keyIdx++}`} style={{ color: match[3] }}>
          {renderStyledTokens(match[4], depth + 1)}
        </span>
      );
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex === 0) return str;
  if (lastIndex < str.length) {
    nodes.push(str.slice(lastIndex));
  }
  return nodes;
}

export function buildFieldInlineStyle(styleObj) {
  if (!styleObj || typeof styleObj !== 'object') return undefined;
  const style = {};
  if (styleObj.weight && FONT_WEIGHT_VALUES[styleObj.weight]) {
    style.fontWeight = FONT_WEIGHT_VALUES[styleObj.weight];
  }
  if (styleObj.color && HEX_COLOR_RE.test(styleObj.color)) {
    style.color = styleObj.color;
  }
  return Object.keys(style).length > 0 ? style : undefined;
}

/**
 * Renders editable page copy text with optional field-level weight/color from pageCopy._styles[styleKey]
 * AND inline tokens (**bold**, [light]...[/light], [#hex]...[/color]).
 */
export function StyledText({ text, styleKey, overrideStyle }) {
  const { pageCopy } = useSiteSettings();
  const fieldStyleObj =
    overrideStyle !== undefined ? overrideStyle : styleKey ? pageCopy?._styles?.[styleKey] : null;
  const inlineStyle = buildFieldInlineStyle(fieldStyleObj);
  const content = renderStyledTokens(text);

  if (!inlineStyle) {
    return <>{content}</>;
  }

  return <span style={inlineStyle}>{content}</span>;
}
