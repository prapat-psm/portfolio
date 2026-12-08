import { describe, expect, it } from "vitest";
import { validateHttpUrl, validateLinkHref } from "./validators";

describe("validateHttpUrl", () => {
  it.each([undefined, null, "", "https://prapat.dev", "http://localhost:3000/x"])(
    "accepts %j",
    (value) => {
      expect(validateHttpUrl(value)).toBe(true);
    },
  );

  it.each(["javascript:alert(1)", "data:text/html,hi", "example.com", "ftp://x.com"])(
    "rejects %j",
    (value) => {
      expect(validateHttpUrl(value)).toEqual(expect.any(String));
    },
  );
});

describe("validateLinkHref", () => {
  it.each([undefined, null, "", "/contact", "/projects?open=x", "https://x.dev", "http://x.dev", "mailto:a@b.co"])(
    "accepts %j",
    (value) => {
      expect(validateLinkHref(value)).toBe(true);
    },
  );

  it.each(["javascript:alert(1)", "contact", "//evil.com", "data:text/html,hi", "mailto:"])(
    "rejects %j",
    (value) => {
      expect(validateLinkHref(value)).toEqual(expect.any(String));
    },
  );
});
