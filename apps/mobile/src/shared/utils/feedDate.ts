export function formatFeedDate(value: string, now: Date = new Date()): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  if (sameDay(date, now)) return formatTime(date);
  if (sameDay(date, yesterday(now))) return `Hier ${formatTime(date)}`;
  if (withinCurrentWeek(date, now)) return `${weekday(date)} ${formatTime(date)}`;
  return absoluteDate(date, now.getFullYear());
}

export function formatCommentDate(value: string, now: Date = new Date()): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  if (sameDay(date, now)) return formatTime(date);
  const time = formatTime(date);
  if (sameDay(date, yesterday(now))) return `Hier, ${time}`;
  if (withinCurrentWeek(date, now)) return `${weekday(date)}, ${time}`;
  return `${absoluteDate(date, now.getFullYear())}, ${time}`;
}

export function formatDateAndCity(
  publishedAt: string,
  city: string,
  now: Date = new Date(),
): string {
  const date = formatFeedDate(publishedAt, now);
  return date ? `${date} | ${city}` : city;
}

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function yesterday(now: Date) {
  const date = new Date(now);
  date.setDate(now.getDate() - 1);
  return date;
}

function withinCurrentWeek(date: Date, now: Date) {
  const start = startOfDay(now);
  start.setDate(start.getDate() - weekdayIndex(start));
  return date >= start && date < startOfDay(now);
}

function weekdayIndex(date: Date) {
  return (date.getDay() + 6) % 7;
}

function startOfDay(date: Date) {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function weekday(date: Date) {
  const label = new Intl.DateTimeFormat("fr-FR", { weekday: "long" }).format(date);
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" }).format(date);
}

function absoluteDate(date: Date, currentYear: number) {
  const options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" };
  if (date.getFullYear() !== currentYear) options.year = "numeric";
  return new Intl.DateTimeFormat("fr-FR", options).format(date);
}
