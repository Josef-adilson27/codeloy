"use client";

import { useRouter } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";

interface BackButtonProps {
  label?: string;
  fallbackUrl?: string;
  className?: string;
  onlyMobile?: boolean; // 👈 Новый пропс
}

export const BackButton = ({
  label = "Назад",
  fallbackUrl = "/profile",
  className = "",
  onlyMobile = false, // 👈 По умолчанию false
}: BackButtonProps) => {
  const router = useRouter();

  const handleBack = () => {
    router.push(fallbackUrl);
  };

  // ✅ Если onlyMobile = true — показываем только на мобилке
  if (onlyMobile) {
    return (
      <button
        onClick={handleBack}
        className={`
          sm:hidden flex items-center justify-center
          w-10 h-10 rounded-lg
          transition-all duration-200
          card-primary p-0 hover:bg-card-primary-hover
          text-gray-300 hover:text-white
          border border-gray-700/50 hover:border-gray-600/50
          ${className}
        `}
        aria-label="Назад"
      >
        <FiArrowLeft className="w-5 h-5" />
      </button>
    );
  }

  // ✅ По умолчанию — показываем на всех устройствах
  return (
    <>
      {/* Десктоп */}
      <button
        onClick={handleBack}
        className={`
          hidden sm:flex items-center gap-2 
          px-4 py-2 rounded-lg text-sm font-medium 
          transition-all duration-200
          card-primary
          hover:bg-card-primary-hover
          ${className}
        `}
      >
        <FiArrowLeft className="w-4 h-4" />
        <span>{label}</span>
      </button>

      {/* Мобилка */}
      <button
        onClick={handleBack}
        className={`
          sm:hidden flex items-center justify-center
          w-10 h-10 rounded-lg
          transition-all duration-200
          card-primary p-0 hover:bg-card-primary-hover
          text-gray-300 hover:text-white
          border border-gray-700/50 hover:border-gray-600/50
          ${className}
        `}
        aria-label="Назад"
      >
        <FiArrowLeft className="w-5 h-5" />
      </button>
    </>
  );
};
