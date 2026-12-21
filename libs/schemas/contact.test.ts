import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact";

const valid = { company: "Acme", email: "a@acme.com", tel: "099-000-0000" };

describe("contactSchema", () => {
  it("accepts a valid submission and trims text", () => {
    const result = contactSchema.safeParse({ ...valid, company: "  Acme  " });
    expect(result.success && result.data.company).toBe("Acme");
  });

  it.each([
    ["company", ""],
    ["company", "x".repeat(101)],
    ["email", "not-an-email"],
    ["tel", "call me"],
    ["tel", "123"],
  ])("rejects %s = %j", (field, value) => {
    const result = contactSchema.safeParse({ ...valid, [field]: value });
    expect(result.success).toBe(false);
  });
});

describe("contactSchema email", () => {
  it("trims and lowercases the email", () => {
    const result = contactSchema.safeParse({ ...valid, email: "  Visitor@ACME.com " });
    expect(result.success && result.data.email).toBe("visitor@acme.com");
  });

  it.each(["", "a@b", "a@@acme.com", "a b@acme.com", `${"x".repeat(250)}@acme.com`])(
    "rejects %j",
    (email) => {
      expect(contactSchema.safeParse({ ...valid, email }).success).toBe(false);
    },
  );
});

describe("contactSchema telephone", () => {
  it.each([
    ["099-000-0000", "0990000000"],
    ["02 123 4567", "021234567"],
    ["+66 99 000 0000", "+66990000000"],
    ["(02) 123-4567", "021234567"],
    ["123456789", "123456789"], // 9 digits
    ["+123456789012345", "+123456789012345"], // 15 digits
  ])("accepts %j and stores the digits as %j", (tel, stored) => {
    const result = contactSchema.safeParse({ ...valid, tel });
    expect(result.success && result.data.tel).toBe(stored);
  });

  it.each([
    "+",
    "12345678", // 8 digits
    "1234567890123456", // 16 digits
    "------------",
    "+++++++",
    "12345678",
    "0990000000000000",
    "099-000-000a",
    "66+990000000",
  ])("rejects %j", (tel) => {
    expect(contactSchema.safeParse({ ...valid, tel }).success).toBe(false);
  });
});

describe("contactSchema messages", () => {
  it.each([
    ["email", "nope", "Invalid email address"],
    ["tel", "12345678", "Invalid telephone number"],
  ])("shows a friendly message for a bad %s", (field, value, message) => {
    const result = contactSchema.safeParse({ ...valid, [field]: value });
    expect(result.success ? null : result.error.issues[0].message).toBe(message);
  });
});
