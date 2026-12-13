"use client";

import { UserRole } from "@/api/auth/types";
import { useGetUserByName } from "@/api/user/user.hooks";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiSearch, FiUser, FiX } from "react-icons/fi";

export interface UserSearchInputUser {
  id: string;
  name: string;
  avatar?: string;
  role?: string;
}

interface SingleUserSearchInputProps {
  value: UserSearchInputUser | null;
  onChange: (teamlead: UserSearchInputUser | null) => void;
  placeholder?: string;
  disabled?: boolean;
  role?: UserRole;
}

export const SingleUserSearchInput = ({
  value,
  onChange,
  placeholder = "Найти тимлида по имени...",
  disabled = false,
  role,
}: SingleUserSearchInputProps) => {

  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Debounce 300мс — чтобы не бить по API на каждый символ
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim()), 300);
    return () => clearTimeout(t);
  }, [query]);

  // Запрос только если набрали 2+ символа и ничего не выбрано
  const { data, isLoading } = useGetUserByName({
    username: debouncedQuery,
    role,
  });

  // API может вернуть одного или массив — приводим к массиву
  const results: UserSearchInputUser[] = Array.isArray(data) ? data : data ? [data] : [];

  // Закрытие по клику вне компонента
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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

  // --- Выбранный тимлид — показываем карточку вместо инпута ---
  if (value) {
    return (
      <div className="flex items-center gap-3 bg-gray-800/50 border border-blue-500/50 rounded-lg p-3">
        {value.avatar ? (
          <Image
            width={100}
            height={100}
            src={value.avatar}
            alt={value.name}
            className="w-9 h-9 rounded-full object-cover border border-gray-600"
          />
        ) : (
          <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center">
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
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700/50 transition"
            aria-label="Сбросить выбор"
          >
            <FiX className="w-4 h-4" />
          </button>
        )}
      </div>
    );
  }

  // --- Поле ввода с выпадающим списком ---
  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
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
          className="w-full bg-gray-800/50 rounded-lg pl-10 pr-3 py-3 text-sm text-white placeholder:text-gray-500 border border-gray-700 focus:outline-none focus:border-blue-500 disabled:opacity-50"
        />
      </div>

      {isOpen && debouncedQuery.length >= 2 && (
        <div className="absolute z-10 mt-2 w-full bg-gray-900 border border-gray-700 rounded-lg shadow-xl max-h-64 overflow-y-auto">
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
                className="w-full flex items-center gap-3 p-3 hover:bg-gray-800 transition text-left"
              >
                {teamlead.avatar ? (
                  <img
                    src={teamlead.avatar}
                    alt={teamlead.name}
                    className="w-8 h-8 rounded-full object-cover border border-gray-700"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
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
