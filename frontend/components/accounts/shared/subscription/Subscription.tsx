"use client";

import { FiStar } from "react-icons/fi";
import { ProfileSectionWrapper_shared } from "@/components/accounts/shared/ProfileSectionWrapper_shared";

export const SubscriptionSection = () => {
  return (
    <ProfileSectionWrapper_shared
      title="Подписка"
      subtitle="Управление тарифом и возможностями профиля"
      icon={FiStar}
    >
      <div className="flex flex-col items-center text-center py-8 px-4 rounded-xl border border-dashed border-gray-800 bg-gray-900/30">
        <div className="w-11 h-11 rounded-full bg-gray-800/80 flex items-center justify-center mb-3">
          <FiStar className="w-5 h-5 text-blue-400" />
        </div>
        <p className="text-sm font-medium text-gray-200">
          Раздел подписок в разработке
        </p>
        <p className="text-xs text-gray-500 mt-1 max-w-sm">
          Сейчас все базовые функции платформы доступны бесплатно. Тарифные
          планы появятся в следующих обновлениях.
        </p>
      </div>
    </ProfileSectionWrapper_shared>
  );
};