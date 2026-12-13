"use client";

import { UserRole } from "@/api/auth/types";
import { useGetUserByName } from "@/api/user/user.hooks";
import { useClickOutside } from "@/hooks/dom/useClickOutside";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { FiSearch, FiUser, FiX } from "react-icons/fi";

export interface UserSearchInputUser {
  id: string;
  name: string;
  avatar?: string;
  role?: string;
}

interface TeamleadSearchInputProps {
  value: UserSearchInputUser | null;
  onChange: (teamlead: UserSearchInputUser | null) => void;
  placeholder?: string;
  disabled?: boolean;
  role?: UserRole;
}

export const UserSearchInput = ({
  value,
  onChange,
  placeholder = "Найти тимлида по имени...",
  disabled = false,
  role,
}: TeamleadSearchInputProps) => {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim()), 300);
    return () => clearTimeout(t);
  }, [query]);

  const { data, isLoading } = useGetUserByName({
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

  const handleSelect = (teamlead: UserSearchInputUser) => {
    onChange(teamlead);
    setQuery("");
    setDebouncedQuery("");
    setIsOpen(false);
  };

  const handleClear = () => {
    onChange(null);
    setQuery("");
    setDebouncedQuery("");
  };

  if (value) {
    return (
      <div className="flex items-center gap-3 bg-gray-800/50 border border-blue-500/50 rounded-xl p-3">
        {value.avatar ? (
          <Image
            width={36}
            height={36}
            src={value.avatar}
            alt={value.name}
            className="w-9 h-9 rounded-full object-cover border border-gray-600 shrink-0"
          />
        ) : (
          <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center shrink-0">
            <FiUser className="w-4 h-4 text-gray-400" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="text-sm text-white font-medium truncate">
            {value.name}
          </p>
          <p className="text-xs text-blue-400">Новый тимлид проекта</p>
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

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative">
        <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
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
          className="w-full min-h-[42px] bg-[var(--input-primary-bg)] rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 border border-gray-700/80 hover:border-gray-600 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/25 disabled:opacity-50 transition-all duration-200"
        />
      </div>

      {isOpen && debouncedQuery.length >= 2 && (
        <div className="absolute z-30 mt-2 w-full bg-gray-900 border border-gray-700 rounded-xl shadow-2xl shadow-black/50 max-h-60 overflow-y-auto custom-scroll">
          {isLoading ? (
            <div className="p-3 text-xs text-gray-500">Поиск...</div>
          ) : results.length === 0 ? (
            <div className="p-3 text-xs text-gray-500">Тимлиды не найдены</div>
          ) : (
            results.map((teamlead) => (
              <button
                key={teamlead.id}
                type="button"
                onClick={() => handleSelect(teamlead)}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 hover:bg-gray-800/60 transition text-left cursor-pointer"
              >
                {teamlead.avatar ? (
                  <img
                    src={teamlead.avatar}
                    alt={teamlead.name}
                    className="w-8 h-8 rounded-full object-cover border border-gray-700 shrink-0"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center shrink-0">
                    <FiUser className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                )}
                <span className="text-sm text-gray-200 truncate">
                  {teamlead.name}
                </span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
};
