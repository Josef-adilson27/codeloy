// components/ui/EditableSection.tsx
'use client';
import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';


export const Subscription = () => {
  return (
    <div className="primaryCard overflow-hidden">
      {/* Заголовок */}
      <div className="p-5 border-b border-gray-800">
        <h3 className="text-white font-semibold flex items-center gap-2">
          Подписка
        </h3>
        <p className="text-gray-400 text-sm mt-1">Пока не доступно</p>
      </div>
      
      {/* Контент */}
      <div className="p-5">
        <div className="text-center py-8">
          <div className="text-4xl mb-3">⭐</div>
          <p className="text-gray-500 text-sm">
            Раздел с подпиской будет доступен позже
          </p>
        </div>
      </div>
    </div>
  );
};