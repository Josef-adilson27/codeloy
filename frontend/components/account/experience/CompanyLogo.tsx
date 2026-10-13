// components/profile/experience/CompanyLogo.tsx
'use client';

import { useState, useMemo } from 'react';
import { FaBuilding } from 'react-icons/fa6';
import { getCompanyLogo } from './utils';


interface CompanyLogoProps {
  companyName: string;
  companyLogo?: string;
  companyUrl?: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: 'w-10 h-10 text-base',
  md: 'w-12 h-12 text-lg',
  lg: 'w-16 h-16 text-2xl',
};

export const CompanyLogo = ({
  companyName,
  companyLogo,
  companyUrl,
  size = 'md',
}: CompanyLogoProps) => {
  const [hasError, setHasError] = useState(false);

  // 🎯 3 источника логотипа в порядке приоритета
  const { url, source } = useMemo(
    () => getCompanyLogo(companyLogo, companyUrl),
    [companyLogo, companyUrl],
  );

  const sizeClass = SIZE_CLASSES[size];
  const initial = companyName.charAt(0).toUpperCase();

  // Fallback — первая буква
  if (!url || hasError) {
    return (
      <div
        className={`
          ${sizeClass}
          rounded-lg bg-gray-900 border border-gray-700
          flex items-center justify-center flex-shrink-0
          overflow-hidden
        `}
      >
        {initial ? (
          <span className="font-bold text-gray-500">{initial}</span>
        ) : (
          <FaBuilding className="w-1/2 h-1/2 text-gray-500" />
        )}
      </div>
    );
  }

  return (
    <div
      className={`
        ${sizeClass}
        rounded-lg bg-gray-900 border border-gray-700
        flex items-center justify-center flex-shrink-0
        overflow-hidden
      `}
      title={`Источник: ${source}`}
    >
      <img
        src={url}
        alt={companyName}
        className="w-full h-full object-contain p-1.5"
        onError={() => setHasError(true)}
        loading="lazy"
      />
    </div>
  );
};