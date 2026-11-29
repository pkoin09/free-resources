// "2026-11-23" -> "November 2026". Parsed as UTC so the month never shifts
// with the visitor's time zone.
export function formatMonthYear(isoDate) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
