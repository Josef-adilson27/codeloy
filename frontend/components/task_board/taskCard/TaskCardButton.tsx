// components/tasks/TaskCardButton.tsx
'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';

// ============================================
// ТИПЫ
// ============================================
type TaskCardButtonVariant = 'blue' | 'red' | 'yellow' | 'green' | 'gray';

interface TaskCardButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: TaskCardButtonVariant;
  isLoading?: boolean;
  loadingText?: string;
  children: ReactNode;
}

// ============================================
// СТИЛИ ПО ВАРИАНТАМ
// ============================================
const VARIANT_STYLES: Record<TaskCardButtonVariant, string> = {
  blue: `
    text-blue-300/80 bg-blue-500/10 border-blue-500/20
    hover:bg-blue-500/30 hover:text-blue-200
  `,
  red: `
    text-red-300/80 bg-red-500/10 border-red-500/20
    hover:bg-red-500/30 hover:text-red-200
  `,
  yellow: `
    text-yellow-300/80 bg-yellow-500/10 border-yellow-500/20
    hover:bg-yellow-500/30 hover:text-yellow-200
  `,
  green: `
    text-green-300/80 bg-green-500/10 border-green-500/20
    hover:bg-green-500/30 hover:text-green-200
  `,
  gray: `
    text-gray-300/80 bg-gray-500/10 border-gray-500/20
    hover:bg-gray-500/30 hover:text-gray-200
  `,
};

// ============================================
// КОМПОНЕНТ
// ============================================
export const TaskCardButton = ({
  variant = 'blue',
  isLoading = false,
  loadingText = 'Загрузка...',
  children,
  className = '',
  disabled,
  ...props
}: TaskCardButtonProps) => {
  return (
    <button
      type="button"
      {...props}
      disabled={disabled || isLoading}
      className={`
        inline-flex items-center justify-center gap-1
        text-[12px] font-medium uppercase tracking-wide
        px-2 py-0.5 rounded
        border transition-all
        cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed
        ${VARIANT_STYLES[variant]}
        ${className}
      `}
    >
      {isLoading ? (
        <>
          <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
          {loadingText}
        </>
      ) : (
        children
      )}
    </button>
  );
};