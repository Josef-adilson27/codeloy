export function calculateDuration(startDate: string, endDate?: string): string {
  const start = new Date(startDate);
  const end = endDate ? new Date(endDate) : new Date();

  const months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  if (months <= 0) return "менее месяца";

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  const parts: string[] = [];
  if (years > 0) {
    const yearWord = years === 1 ? "год" : years < 5 ? "года" : "лет";
    parts.push(`${years} ${yearWord}`);
  }
  if (remainingMonths > 0) {
    parts.push(`${remainingMonths} мес`);
  }

  return parts.join(" ");
}

export function formatPeriod(
  startDate: string,
  endDate?: string,
  isCurrent?: boolean,
): string {
  const start = new Date(startDate).toLocaleDateString("ru-RU", {
    month: "short",
    year: "numeric",
  });

  if (isCurrent) return `${start} — настоящее время`;

  const end = endDate
    ? new Date(endDate).toLocaleDateString("ru-RU", {
        month: "short",
        year: "numeric",
      })
    : "—";

  return `${start} — ${end}`;
}