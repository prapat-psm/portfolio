import { describe, expect, it } from "vitest";
import { HTTP_ERROR_STATUSES, getStatusCopy } from "./http-status";

describe("getStatusCopy", () => {
  it.each([
    [401, "Insert coin"],
    [403, "Access denied"],
    [404, "Level not found"],
    [500, "Game over"],
    [503, "Under maintenance"],
  ])("gives %i its own pixel title", (status, title) => {
    expect(getStatusCopy(status)).toMatchObject({ status, title });
  });

  it("has a message for every supported status", () => {
    for (const status of HTTP_ERROR_STATUSES) {
      expect(getStatusCopy(status).message.length).toBeGreaterThan(10);
    }
  });

  it("falls back to the 404 copy for other 4xx codes", () => {
    expect(getStatusCopy(410)).toMatchObject({ status: 410, title: "Level not found" });
  });

  it("falls back to the 500 copy for other 5xx codes and invalid input", () => {
    expect(getStatusCopy(502)).toMatchObject({ status: 502, title: "Game over" });
    expect(getStatusCopy(200)).toMatchObject({ status: 500, title: "Game over" });
    expect(getStatusCopy(Number.NaN)).toMatchObject({ status: 500, title: "Game over" });
  });

  it("treats a non-integer code as a 500 instead of printing it", () => {
    expect(getStatusCopy(404.5)).toMatchObject({ status: 500, title: "Game over" });
  });
});
