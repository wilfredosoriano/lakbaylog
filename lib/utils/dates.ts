export function nowIso() {
  return new Date().toISOString();
}

export function formatDate(date?: string) {
  if (!date) return "No date";
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(date));
}

export function formatDateRange(startDate?: string, endDate?: string) {
  if (!startDate) return "Dates not set";
  if (!endDate) return formatDate(startDate);
  return `${formatDate(startDate)} - ${formatDate(endDate)}`;
}
