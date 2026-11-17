// components/ui/CircularProgress.tsx
'use client';

interface CircularProgressProps {
  /** Общее количество (например, всего задач) */
  total: number;
  /** Процент выполнения (0-100) */
  percent: number;
  /** Размер в пикселях (по умолчанию 96) */
  size?: number;
  /** Толщина линии (по умолчанию 6) */
  strokeWidth?: number;
  /** Цвет прогресса (по умолчанию авто по проценту) */
  color?: 'auto' | 'blue' | 'green' | 'yellow' | 'red' | 'purple';
  /** Показывать ли общее количество под процентом */
  showTotal?: boolean;
  /** Подпись под процентом */
  label?: string;
  /** Класс для контейнера */
  className?: string;
}

// ============================================
// ЦВЕТА ПО ПРОЦЕНТУ
// ============================================
const getAutoColor = (percent: number): string => {
  if (percent >= 100) return 'stroke-emerald-400';
  if (percent >= 70) return 'stroke-blue-400';
  if (percent >= 40) return 'stroke-amber-400';
  return 'stroke-rose-400';
};

const getTextColor = (percent: number): string => {
  if (percent >= 100) return 'text-emerald-400';
  if (percent >= 70) return 'text-blue-400';
  if (percent >= 40) return 'text-amber-400';
  return 'text-rose-400';
};

// ============================================
// ЯВНЫЕ ЦВЕТА
// ============================================
const EXPLICIT_COLORS = {
  blue: { stroke: 'stroke-blue-400', text: 'text-blue-400' },
  green: { stroke: 'stroke-emerald-400', text: 'text-emerald-400' },
  yellow: { stroke: 'stroke-amber-400', text: 'text-amber-400' },
  red: { stroke: 'stroke-rose-400', text: 'text-rose-400' },
  purple: { stroke: 'stroke-violet-400', text: 'text-violet-400' },
};

// ============================================
// КОМПОНЕНТ
// ============================================
export const CircularProgress = ({
  total,
  percent,
  size = 96,
  strokeWidth = 6,
  color = 'auto',
  showTotal = true,
  label,
  className = '',
}: CircularProgressProps) => {
  // 👇 Ограничиваем процент
  const clampedPercent = Math.min(100, Math.max(0, percent));

  // 👇 Геометрия
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clampedPercent / 100) * circumference;

  // 👇 Цвета
  const strokeColor =
    color === 'auto' ? getAutoColor(clampedPercent) : EXPLICIT_COLORS[color].stroke;
  const textColor =
    color === 'auto' ? getTextColor(clampedPercent) : EXPLICIT_COLORS[color].text;

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        className="w-full h-full -rotate-90"
        viewBox={`0 0 ${size} ${size}`}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(clampedPercent)}
        aria-label={label || `Прогресс: ${Math.round(clampedPercent)}%`}
      >
        {/* Фон */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-gray-800"
        />

        {/* Прогресс */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className={`${strokeColor} transition-all duration-1000 ease-out`}
        />
      </svg>

      {/* Центр */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={`font-bold leading-none ${textColor}`}
          style={{ fontSize: size * 0.22 }}
        >
          {Math.round(clampedPercent)}%
        </span>

        {showTotal && (
          <span
            className="text-gray-500 mt-0.5 leading-none"
            style={{ fontSize: size * 0.11 }}
          >
            {total}
          </span>
        )}

        {label && (
          <span
            className="text-gray-500 uppercase tracking-wide mt-0.5 leading-none"
            style={{ fontSize: size * 0.09 }}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
};