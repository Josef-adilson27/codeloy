"use client";

import { useCallback, useRef, useState } from "react";
import { FiSearch, FiX, FiAlertCircle, FiRefreshCw } from "react-icons/fi";
import { UserRole } from "@/api/auth/types";
import { useGetUserByName } from "@/api/user/user.hooks";
import { useClickOutside } from "@/hooks/dom/useClickOutside";
import { useDebounce } from "@/hooks/data/useDebounce";
import { UserAvatar } from "@/components/ui/UserAvatar";

export interface UserSearchInputUser {
  id: string;
  name: string;
  avatar?: string;
  role?: string;
}

interface PrimaryUserSearchComboBoxProps {
  value: UserSearchInputUser | null;
  onChange: (user: UserSearchInputUser | null) => void;
  placeholder?: string;
  disabled?: boolean;
  role?: UserRole;
  selectedLabel?: string;
  minSearchLength?: number;
  className?: string;
}

export const PrimaryUserSearchComboBox = ({
  value,
  onChange,
  placeholder = "Найти пользователя по имени...",
  disabled = false,
  role,
  selectedLabel = "Выбранный пользователь",
  minSearchLength = 2,
  className = "",
}: PrimaryUserSearchComboBoxProps) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const debouncedQuery = useDebounce(query.trim(), 300);

  const { data, isLoading, error, refetch } = useGetUserByName({
    username: debouncedQuery,
    role,
  });

  const results: UserSearchInputUser[] = Array.isArray(data)
    ? data
    : data
      ? [data]
      : [];

  const closeDropdown = useCallback(() => setIsOpen(false), []);
  useClickOutside(containerRef, isOpen, closeDropdown);

  const handleSelect = (user: UserSearchInputUser) => {
    onChange(user);
    setQuery("");
    setIsOpen(false);
  };

  const handleClear = () => {
    onChange(null);
    setQuery("");
  };

  // 👇 Выбранный пользователь — карточка
  if (value) {
    return (
      <div
        className={`flex items-center gap-3 bg-gray-800/50 border border-blue-500/50 rounded-xl p-3 ${className}`}
      >
        <UserAvatar
          size={36}
          src={value.avatar}
          name={value.name}
          iconFallback
          className="w-9 h-9 border border-gray-600"
          fallbackClassName="bg-gray-700 text-gray-300"
        />

        <div className="flex-1 min-w-0">
          <p className="text-sm text-white font-medium truncate">
            {value.name}
          </p>
          <p className="text-xs text-blue-400">{selectedLabel}</p>
        </div>

        {!disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700/50 transition cursor-pointer shrink-0"
            aria-label="Сбросить выбор"
          >
            <FiX className="w-4 h-4" />
          </button>
        )}
      </div>
    );
  }

  // 👇 Инпут с выпадающим списком
  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <div className="relative">
        <FiSearch
          className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${
            error ? "text-red-400" : "text-gray-500"
          }`}
        />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            w-full min-h-[42px]
            bg-[var(--input-primary-bg)] rounded-xl
            pl-10 pr-3.5 py-2.5
            text-sm text-white placeholder:text-gray-500
            border
            ${
              error
                ? "border-red-500/70 focus:border-red-500 focus:ring-red-500/25"
                : "border-gray-700/80 hover:border-gray-600 focus:border-sky-500 focus:ring-sky-500/25"
            }
            focus:outline-none focus:ring-2
            disabled:opacity-50
            transition-all duration-200
          `}
        />
      </div>

      {isOpen && debouncedQuery.length >= minSearchLength && (
        <div className="absolute z-30 mt-2 w-full bg-gray-900 border border-gray-700 rounded-xl shadow-2xl shadow-black/50 max-h-60 overflow-y-auto custom-scroll">
          {/* 👇 ОШИБКА */}
          {error ? (
            <div className="p-4 text-center">
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                  <FiAlertCircle className="w-5 h-5 text-red-400" />
                </div>
                <p className="text-xs text-red-400 font-medium">
                  Не удалось загрузить пользователей
                </p>
                <p className="text-[11px] text-gray-500 max-w-[250px]">
                  {error.message || "Проверьте подключение и попробуйте снова"}
                </p>
                <button
                  type="button"
                  onClick={() => refetch()}
                  className="mt-1 px-3 py-1.5 text-xs font-medium bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-200 rounded-lg transition flex items-center gap-1.5"
                >
                  <FiRefreshCw className="w-3 h-3" />
                  Повторить
                </button>
              </div>
            </div>
          ) : isLoading ? (
            // 👇 ЗАГРУЗКА
            <div className="p-3 text-xs text-gray-500 flex items-center gap-2">
              <span className="w-3 h-3 border-2 border-gray-600 border-t-sky-400 rounded-full animate-spin" />
              Поиск...
            </div>
          ) : results.length === 0 ? (
            // 👇 ПУСТО
            <div className="p-3 text-xs text-gray-500">
              Пользователи не найдены
            </div>
          ) : (
            // 👇 РЕЗУЛЬТАТЫ
            results.map((user) => (
              <button
                key={user.id}
                type="button"
                onClick={() => handleSelect(user)}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 hover:bg-gray-800/60 transition text-left cursor-pointer"
              >
                <UserAvatar
                  size={32}
                  src={user.avatar}
                  name={user.name}
                  iconFallback
                  className="w-8 h-8 border border-gray-700"
                  fallbackClassName="bg-gray-700 text-gray-300"
                />
                <span className="text-sm text-gray-200 truncate">
                  {user.name}
                </span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
};
