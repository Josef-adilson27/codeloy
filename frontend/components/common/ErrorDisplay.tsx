// components/ui/ErrorDisplay.tsx
'use client';

import { FiAlertCircle,FiRefreshCw,FiHome} from "react-icons/fi";
import Link from 'next/link';
import { PrimaryButton } from '../ui/PrimaryButton';

interface ErrorDisplayProps {
  /** Сообщение об ошибке */
  message?: string;
  /** Дополнительное описание ошибки */
  description?: string;
  /** Функция для повторной попытки */
  onRetry?: () => void;
  /** Показывать ли кнопку "На главную" */
  showHomeButton?: boolean;
  /** Размер иконки */
  iconSize?: number;
  /** Дополнительные классы */
  className?: string;
}

export const ErrorDisplay = ({
  message = 'Произошла ошибка',
  description = 'Что-то пошло не так. Попробуйте позже.',
  onRetry,

  showHomeButton = true,
  iconSize = 64,
  className = '',
}: ErrorDisplayProps) => {


  return (
    <div className={`w-full flex flex-col items-center justify-center py-16 px-4 ${className}`}>
      {/* Иконка статуса */}
      <div className="relative">
        <div className={`
          w-24 h-24 rounded-full flex items-center justify-center
          bg-red-500/10 border border-red-500/30
        `}>
          <FiAlertCircle className={`w-${iconSize / 4} h-${iconSize / 4} text-red-400`} />
        </div>
    
      </div>

      {/* Заголовок ошибки */}
      <h2 className="text-2xl font-bold text-white mt-6">
        {message}
      </h2>

      {/* Сообщение */}
      <p className="text-gray-400 text-center mt-2 max-w-md">
        { description}
      </p>

      {/* Действия */}
      <div className="flex flex-wrap items-center gap-3 mt-8">
        {onRetry && (
          <PrimaryButton
            onClick={onRetry}
            variant="primary"
          >
            <FiRefreshCw className="w-4 h-4" />
            Попробовать снова
          </PrimaryButton>
        )}

        {showHomeButton && (
          <Link href="/profile">
            <PrimaryButton
              variant="gray_800"
            >
              <FiHome className="w-4 h-4" />
              На главную
            </PrimaryButton>
          </Link>
        )}
      </div>

    </div>
  );
};