type DateInput = Date | string | number;

const utcDateFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC",
  dateStyle: "medium",
});

export function formatUtcDate(value: DateInput | null | undefined, emptyLabel = "Not available"): string {
  if (value === null || value === undefined || value === "") return emptyLabel;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? "Unavailable" : `${utcDateFormatter.format(date)} UTC`;
}
