const ALLOWED_TAGS = new Set([
  "p",
  "br",
  "strong",
  "em",
  "ul",
  "ol",
  "li",
  "a",
  "pre",
  "code",
  "blockquote",
  "div",
]);

const ENTITY_MAP: Record<string, string> = {
  "&nbsp;": " ",
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
};

function decodeEntities(text: string): string {
  return text.replace(
    /&(nbsp|amp|lt|gt|quot|#39);/gi,
    (match) => ENTITY_MAP[match.toLowerCase()] ?? match,
  );
}

/**
 * Extracts readable plain text from rich-text HTML for validation and previews.
 */
export function richTextToPlainText(html: string): string {
  if (!html) return "";
  const withBreaks = html
    .replace(/<\s*br\s*\/?>/gi, "\n")
    .replace(/<\/\s*(p|div|li|blockquote|pre)\s*>/gi, "\n");
  const stripped = withBreaks.replace(/<[^>]+>/g, "");
  return decodeEntities(stripped)
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function isRichTextEmpty(html: string): boolean {
  return richTextToPlainText(html).length === 0;
}

function isSafeHref(href: string): boolean {
  const trimmed = href.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function sanitizeAttribute(tag: string, rawAttrs: string): string {
  if (tag !== "a") return "";
  const hrefMatch = rawAttrs.match(/href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
  const rawHref = hrefMatch?.[1] ?? hrefMatch?.[2] ?? hrefMatch?.[3] ?? "";
  if (!isSafeHref(rawHref)) return "";
  const escaped = rawHref.trim().replace(/"/g, "&quot;");
  return ` href="${escaped}" target="_blank" rel="noopener noreferrer"`;
}

/**
 * Sanitizes and normalizes rich-text HTML for safe storage and API submission.
 */
export function sanitizeRichTextHtml(html: string): string {
  if (!html) return "";

  // Remove dangerous elements and their inner content completely.
  let cleaned = html.replace(
    /<\s*(script|style|iframe|object|embed)\b[^>]*>[\s\S]*?<\/\s*\1\s*>/gi,
    "",
  );

  // Normalize <b> and <i> to semantic <strong> and <em>.
  cleaned = cleaned
    .replace(/<\s*(\/?)b(\s+[^>]*)?>/gi, "<$1strong$2>")
    .replace(/<\s*(\/?)i(\s+[^>]*)?>/gi, "<$1em$2>");

  // Filter tags and attributes.
  cleaned = cleaned.replace(
    /<\s*(\/?)\s*([a-z0-9-]+)([^>]*)>/gi,
    (_full, slash: string, rawTag: string, rawAttrs: string) => {
      const tag = rawTag.toLowerCase();
      if (!ALLOWED_TAGS.has(tag)) return "";
      if (slash) return `</${tag}>`;
      if (tag === "br") return "<br />";
      const attrs = sanitizeAttribute(tag, rawAttrs);
      return `<${tag}${attrs}>`;
    },
  );

  return cleaned.trim();
}

/**
 * Serializes editor HTML for API submission. Returns an empty string when the
 * editor contains no meaningful text.
 */
export function serializeRichText(html: string): string {
  if (isRichTextEmpty(html)) return "";
  return sanitizeRichTextHtml(html);
}

/**
 * Normalizes a user-entered URL so links without a scheme default to https://.
 */
export function normalizeLinkUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const candidate = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  return isSafeHref(candidate) ? candidate : null;
}
