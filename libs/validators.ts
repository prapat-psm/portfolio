/**
 * Payload field validator: empty, or an absolute http(s) URL.
 * Blocks `javascript:` and other schemes that would run when the link is clicked.
 */
export const validateHttpUrl = (value: unknown): true | string => {
  if (value === null || value === undefined || value === "") return true;
  if (typeof value !== "string") return "Must be a URL";

  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:"
      ? true
      : "URL must start with http:// or https://";
  } catch {
    return "Must be a full URL, e.g. https://example.com";
  }
};

/**
 * Payload field validator for links editors type: empty, an internal path (`/contact`),
 * an absolute http(s) URL, or `mailto:`. Blocks `javascript:` and protocol-relative `//host`.
 */
export const validateLinkHref = (value: unknown): true | string => {
  if (value === null || value === undefined || value === "") return true;
  if (typeof value !== "string") return "Must be a link";
  if (value.startsWith("/")) {
    return value.startsWith("//") ? "Use https:// for external links" : true;
  }
  if (/^mailto:[^@\s]+@[^@\s]+$/.test(value)) return true;
  return validateHttpUrl(value) === true
    ? true
    : "Use a path like /contact, a full https:// URL or mailto:";
};
