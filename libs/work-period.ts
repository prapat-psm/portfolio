import type { WorkExperience } from "@/payload-types";

export type WorkDate = {
  /** Human label, e.g. "Jan 2022". */
  label: string;
  /** Machine-readable value for `<time dateTime>`, e.g. "2022-01". */
  dateTime: string;
};

export type WorkPeriod = {
  start: WorkDate;
  /** null while the job is current. */
  end: WorkDate | null;
  label: string;
};

type PeriodInput = Pick<WorkExperience, "yearStart" | "yearEnd" | "isCurrent">;

// Read in UTC: Payload stores month-only dates as an ISO string, and formatting
// them in the server or visitor zone could shift the month (and break hydration).
const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const EMPTY: WorkDate = { label: "", dateTime: "" };

const toWorkDate = (value?: string | null): WorkDate => {
  if (!value) return EMPTY;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return EMPTY;
  return { label: monthYear.format(date), dateTime: date.toISOString().slice(0, 7) };
};

export const formatWorkPeriod = ({ yearStart, yearEnd, isCurrent }: PeriodInput): WorkPeriod => {
  const start = toWorkDate(yearStart);
  // An unparsable end date counts as "no end date" rather than an empty <time>.
  const parsedEnd = isCurrent ? EMPTY : toWorkDate(yearEnd);
  const end = parsedEnd.label ? parsedEnd : null;
  return { start, end, label: `${start.label} — ${end ? end.label : "Present"}` };
};
