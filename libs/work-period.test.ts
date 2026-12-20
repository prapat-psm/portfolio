import { describe, expect, it } from "vitest";
import { formatWorkPeriod } from "./work-period";

describe("formatWorkPeriod", () => {
  it("formats a finished job as 'Mon YYYY — Mon YYYY'", () => {
    const period = formatWorkPeriod({
      yearStart: "2022-01-01T12:00:00.000Z",
      yearEnd: "2026-04-01T12:00:00.000Z",
      isCurrent: false,
    });
    expect(period.label).toBe("Jan 2022 — Apr 2026");
    expect(period.start).toEqual({ label: "Jan 2022", dateTime: "2022-01" });
    expect(period.end).toEqual({ label: "Apr 2026", dateTime: "2026-04" });
  });

  it("shows Present for the current job, even if an end date is left over", () => {
    const period = formatWorkPeriod({
      yearStart: "2026-08-01T12:00:00.000Z",
      yearEnd: "2026-10-01T12:00:00.000Z",
      isCurrent: true,
    });
    expect(period.label).toBe("Aug 2026 — Present");
    expect(period.end).toBeNull();
  });

  it("shows Present when there is no end date", () => {
    expect(formatWorkPeriod({ yearStart: "2015-06-01T12:00:00.000Z" }).label).toBe(
      "Jun 2015 — Present",
    );
  });

  it("reads dates in UTC so the month never shifts with the server or visitor time zone", () => {
    // Midnight UTC on the 1st is still the previous month in UTC-x zones.
    expect(formatWorkPeriod({ yearStart: "2020-03-01T00:00:00.000Z" }).start.label).toBe(
      "Mar 2020",
    );
  });

  it("treats an invalid end date as Present instead of an empty end", () => {
    const period = formatWorkPeriod({
      yearStart: "2022-01-01T12:00:00.000Z",
      yearEnd: "not-a-date",
      isCurrent: false,
    });
    expect(period.end).toBeNull();
    expect(period.label).toBe("Jan 2022 — Present");
  });

  it("returns empty labels for a missing or invalid date instead of 'Invalid Date'", () => {
    expect(formatWorkPeriod({ yearStart: "" }).start).toEqual({ label: "", dateTime: "" });
    expect(formatWorkPeriod({ yearStart: "not-a-date" }).start).toEqual({
      label: "",
      dateTime: "",
    });
  });
});
