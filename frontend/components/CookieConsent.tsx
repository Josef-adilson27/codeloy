// components/ui/CookieConsent.tsx
"use client";

import { useState, useEffect } from "react";
import { FiX, FiCheck, FiSettings, FiShield } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface CookieConsentProps {
  title?: string;
  description?: string;
  privacyPolicyUrl?: string;
}

export const CookieConsent = ({
  title = "🍪 Мы используем куки",
  description = "Мы используем файлы cookie, чтобы улучшить ваш опыт работы с сайтом, анализировать трафик и персонализировать контент.",
  privacyPolicyUrl = "/privacy_policy",
}: CookieConsentProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
    functional: false,
  });

  // Проверяем, дал ли пользователь согласие
  useEffect(() => {
    const checkConsent = async () => {
      try {
        const response = await fetch("/api/cookie-consent", {
          method: "GET",
          credentials: "include",
        });
        const data = await response.json();

        if (!data.hasConsent) {
          setIsVisible(true);
        }
      } catch {
        // Если ошибка — показываем баннер
        setIsVisible(true);
      }
    };

    checkConsent();
  }, []);

  const saveConsent = async (prefs: typeof preferences) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/cookie-consent", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          preferences: prefs,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save consent");
      }

      setIsVisible(false);
      applyPreferences(prefs);
      toast.success("Настройки сохранены");
    } catch (error) {
      toast.error("Ошибка при сохранении настроек");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAcceptAll = () => {
    const prefs = {
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true,
    };
    saveConsent(prefs);
  };

  const handleAcceptSelected = () => {
    saveConsent(preferences);
  };

  const handleReject = () => {
    const prefs = {
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false,
    };
    saveConsent(prefs);
  };

  const applyPreferences = (prefs: typeof preferences) => {
    if (prefs.analytics) {
      // Включить аналитику
      console.log("🔍 Analytics enabled");
    }
    if (prefs.marketing) {
      // Включить маркетинг
      console.log("📢 Marketing enabled");
    }
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: "spring", damping: 25 }}
        className="fixed bottom-0 left-0 right-0 z-[9999] p-4 md:p-6"
      >
        <div className="w-[90%] mx-auto">
          <div className="bg-gray-900/30 p-10  backdrop-blur-lg border border-gray-700/50 rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
            <div className="flex flex-col md:flex-row items-center justify-center   gap-6   ">
              {/* Контент */}
              <div className="min-w-0 ">
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="text-sm text-gray-400 mt-1 leading-relaxed">
                  {description}
                </p>
                <a
                  href={privacyPolicyUrl}
                  className="text-xs text-blue-400 hover:text-blue-300 transition mt-2 inline-block"
                >
                  Подробнее о политике
                </a>
              </div>

              {/* Кнопки */}
              <div className="flex flex-col sm:flex-row gap-2    ">
                <button
                  onClick={handleAcceptAll}
                  disabled={isLoading}
                  className="px-5 py-2.5 bg-blue-700 hover:bg-blue-600 disabled:opacity-50 text-white text-sm font-medium rounded-xl transition flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  ) : (
                    <FiCheck className="w-4 h-4" />
                  )}
                  Принять все
                </button>

                <button
                  onClick={handleReject}
                  disabled={isLoading}
                  className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 text-white text-sm font-medium rounded-xl transition flex items-center justify-center gap-2"
                >
                  Отклонить
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
