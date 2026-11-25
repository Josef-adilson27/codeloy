"use client";

interface DayDividerProps {
  date: Date;
}

const MONTHS_GENITIVE = [
  "января",
  "февраля",
  "марта",
  "апреля",
  "мая",
  "июня",
  "июля",
  "августа",
  "сентября",
  "октября",
  "ноября",
  "декабря",
];

const formatDayLabel = (date: Date): string => {
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  const isSameDay = (a: Date, b: Date) =>
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear();

  if (isSameDay(date, today)) return "Сегодня";
  if (isSameDay(date, yesterday)) return "Вчера";

  const isSameYear = date.getFullYear() === today.getFullYear();
  const day = date.getDate();
  const month = MONTHS_GENITIVE[date.getMonth()];

  return isSameYear
    ? `${day} ${month}`
    : `${day} ${month} ${date.getFullYear()}`;
};

export const DayDivider = ({ date }: DayDividerProps) => {
  const label = formatDayLabel(date);

  return (
    <div className="flex items-center gap-3 my-4 select-none">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gray-700/60" />
      <span
        className="
          px-3 py-1 rounded-full
          bg-gray-800/80 border border-gray-700/50
          text-[11px] font-medium text-gray-400
          backdrop-blur-sm
        "
      >
        {label}
      </span>
      <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gray-700/60" />
    </div>
  );
};
