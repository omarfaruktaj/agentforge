import { HTML_TAG_REGEX, MULTIPLE_SPACES_REGEX, WHITESPACE_REGEX, NON_ALPHANUMERIC_REGEX } from "@/constants/regex";

// ---- Input Sanitization ----

/**
 * Sanitize a string by removing HTML tags and normalizing whitespace.
 */
export function sanitizeString(input: string): string {
  return input
    .replace(HTML_TAG_REGEX, "")
    .replace(MULTIPLE_SPACES_REGEX, " ")
    .replace(WHITESPACE_REGEX, "")
    .trim();
}

/**
 * WARNING: This is basic server-side HTML sanitization only.
 * It is NOT a substitute for proper client-side sanitization with DOMPurify.
 * Always use DOMPurify on the client side before rendering user HTML content.
 *
 * This function performs a defensive strip of known-dangerous HTML patterns
 * but regex-based sanitization cannot guarantee complete XSS prevention.
 */
export function sanitizeHtml(html: string): string {
  return html
    // Remove dangerous tags (script, iframe, object, embed, form, base)
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
    .replace(/<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi, "")
    .replace(/<embed\b[^>]*>/gi, "")
    .replace(/<form\b[^<]*(?:(?!<\/form>)<[^<]*)*<\/form>/gi, "")
    .replace(/<base\b[^>]*>/gi, "")
    // Remove event handler attributes (onclick, onload, onerror, etc.)
    .replace(/\bon\w+\s*=\s*"[^"]*"/gi, "")
    .replace(/\bon\w+\s*=\s*'[^']*'/gi, "")
    .replace(/\bon\w+\s*=\s*[^\s>]*/gi, "")
    // Remove dangerous URI schemes
    .replace(/javascript\s*:/gi, "")
    .replace(/vbscript\s*:/gi, "")
    .replace(/data\s*:\s*text\/html/gi, "");
}

/**
 * Encode angle brackets in a string as HTML entities.
 * This is a safer alternative when you want to display raw text
 * without any HTML interpretation at all.
 */
export function encodeHtmlEntities(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

/**
 * Sanitize rich text HTML, allowing only a safe subset of tags and attributes.
 * Allowed tags: p, br, strong, em, ul, ol, li, h1-h6, blockquote, code, pre, a (href only)
 * All other tags are stripped (content inside is preserved as text).
 *
 * WARNING: For production use, always apply DOMPurify on the client side as well.
 * Regex-based HTML sanitization cannot be 100% secure.
 */
export function sanitizeRichText(html: string): string {
  const allowedTags = new Set([
    "p", "br", "strong", "em", "ul", "ol", "li",
    "h1", "h2", "h3", "h4", "h5", "h6",
    "blockquote", "code", "pre", "a",
  ]);

  // First, run the basic sanitizeHtml to remove dangerous patterns
  let result = sanitizeHtml(html);

  // Process tags: keep allowed, strip disallowed
  result = result.replace(/<\/?([a-zA-Z][a-zA-Z0-9]*)\b[^>]*>/g, (fullMatch, tagName) => {
    const lowerTag = tagName.toLowerCase();

    if (!allowedTags.has(lowerTag)) {
      // Strip the tag but keep any content inside (just remove the tag itself)
      return "";
    }

    // For closing tags, just return them as-is
    if (fullMatch.startsWith("</")) {
      return `</${lowerTag}>`;
    }

    // For self-closing tags like <br> or <br/>, return as-is
    if (lowerTag === "br") {
      return "<br>";
    }

    // For <a> tags, only allow href attribute with safe protocols
    if (lowerTag === "a") {
      const hrefMatch = fullMatch.match(/href\s*=\s*["']([^"']*)["']/i);
      if (hrefMatch) {
        const href = hrefMatch[1];
        // Only allow http, https, mailto, tel protocols
        if (/^(https?:|mailto:|tel:)/i.test(href)) {
          return `<a href="${href}">`;
        }
      }
      // If no safe href, strip the tag
      return "";
    }

    // For all other allowed tags, strip all attributes (including class, style, etc.)
    return `<${lowerTag}>`;
  });

  return result;
}

/**
 * Normalize a string for search/comparison by removing special characters.
 */
export function normalizeForSearch(input: string): string {
  return input
    .toLowerCase()
    .replace(NON_ALPHANUMERIC_REGEX, " ")
    .replace(MULTIPLE_SPACES_REGEX, " ")
    .trim();
}

// ---- Hashing (client-side, for non-security purposes only) ----

/**
 * Generate a simple hash for a string (NOT for security - use bcrypt server-side).
 * Useful for cache keys or deduplication.
 */
export function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0; // Convert to 32-bit integer
  }
  return Math.abs(hash).toString(36);
}

// ---- Token/ID Generation ----

/**
 * Generate a random alphanumeric string.
 * NOT for security-sensitive purposes (use crypto.randomUUID or crypto.getRandomValues for that).
 */
export function generateRandomString(length: number = 16): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  return Array.from(array, (byte) => chars[byte % chars.length]).join("");
}

/**
 * Generate a simple short ID (not UUID - for display purposes).
 */
export function generateShortId(length: number = 8): string {
  return generateRandomString(length).toLowerCase();
}

// ---- Content Security ----

/**
 * Check if a URL is safe (same origin or whitelisted).
 */
export function isSafeUrl(url: string, allowedOrigins: string[] = []): boolean {
  try {
    const parsed = new URL(url);
    const safeProtocols = ["https:", "http:", "mailto:", "tel:"];
    if (!safeProtocols.includes(parsed.protocol)) {
      return false;
    }
    // Check for javascript: protocol (already covered but explicit check)
    if (parsed.protocol === "javascript:") {
      return false;
    }
    // If allowed origins specified, check against them
    if (allowedOrigins.length > 0) {
      return allowedOrigins.some(
        (origin) => parsed.origin === new URL(origin).origin
      );
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Strip potentially dangerous attributes from an object.
 */
export function stripDangerousProps<T extends Record<string, unknown>>(
  obj: T,
  dangerousKeys: string[] = ["password", "token", "secret", "apiKey", "privateKey"]
): Partial<T> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (!dangerousKeys.includes(key)) {
      result[key] = value;
    }
  }
  return result as Partial<T>;
}

// ---- Password Utilities (client-side checks only) ----

/**
 * Calculate password strength score (0-4).
 * 0: Very weak, 1: Weak, 2: Fair, 3: Strong, 4: Very strong
 */
export function calculatePasswordStrength(password: string): number {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;
  return Math.min(score, 4);
}

/**
 * Get a label for a password strength score.
 */
export function getPasswordStrengthLabel(score: number): string {
  const labels = ["Very weak", "Weak", "Fair", "Strong", "Very strong"];
  return labels[score] ?? "Unknown";
}

/**
 * Get a color class for a password strength score.
 */
export function getPasswordStrengthColor(score: number): string {
  const colors = [
    "bg-red-500",
    "bg-orange-500",
    "bg-yellow-500",
    "bg-green-500",
    "bg-emerald-500",
  ];
  return colors[score] ?? "bg-gray-500";
}
