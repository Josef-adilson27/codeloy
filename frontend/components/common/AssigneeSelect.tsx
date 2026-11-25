"use client"
import { ProjectParticipant } from "@/api/project/types";
import React, { useEffect, useMemo, useRef, useState } from "react";

import { FiSearch, FiUser, FiX } from "react-icons/fi";

import Image from "next/image";
import { getRoleLabel } from "../ui/chat/input/utils";



interface AssigneeSelectProps {
  participants: ProjectParticipant[] | undefined;
  value: string | null;
  onChange: (userId: string | null) => void;
  error?: string;
}

export const AssigneeSelect = ({
  participants,
  value,
  onChange,
  error,
}: AssigneeSelectProps) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Активные участники (исключаем LEFT / KICKEDOUT)
  const activeParticipants = useMemo(
    () => (participants ?? []).filter((p) => p.status === "ACTIVE" && p.user),
    [participants],
  );

  // Выбранный участник (по userId)
  const selected = useMemo(
    () => activeParticipants.find((p) => p.userId === value) ?? null,
    [activeParticipants, value],
  );

  // Фильтр по имени
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return activeParticipants;
    return activeParticipants.filter((p) =>
      p.user.name.toLowerCase().includes(q),
    );
  }, [activeParticipants, query]);

  // Закрытие по клику вне
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (userId: string) => {
    onChange(userId);
    setQuery("");
    setIsOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(null);
    setQuery("");
  };

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
        <FiUser className="w-4 h-4" />
        Исполнитель
        <span className="text-gray-500 font-normal">(опционально)</span>
      </label>
      {selected ? (
        <div className="flex items-center gap-2 bg-card-primary  border border-gray-700 rounded-lg px-3 py-2">
       
          <div className="flex-1 min-w-0">
            <p className="text-sm text-white truncate">{selected.user.name}</p>
      
          </div>
          <button
            type="button"
            onClick={handleClear}
            className="p-1 rounded-md text-gray-500 hover:text-white hover:bg-gray-700/50 transition"
            aria-label="Сбросить исполнителя"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>
      ) : (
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
            placeholder="Выбрать из команды..."
            className={`
              
              ${
                error
                  ? "border-red-500/60 focus:border-red-500"
                  : "border-gray-700 focus:border-blue-500"
              }
            `}
          />
        </div>
      )}

      {isOpen && !selected && (
        <div className="absolute z-20 mt-1 w-full bg-card-primary border border-gray-700/60 rounded-lg shadow-xl backdrop-blur-md max-h-64 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="p-3 text-xs text-gray-500 text-center">
              {activeParticipants.length === 0
                ? "В команде нет активных участников"
                : "Никого не найдено"}
            </div>
          ) : (
            filtered.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelect(p.userId)}
                className="
                  w-full flex items-center gap-3 px-3 py-2.5
                  hover:bg-gray-700/40 transition text-left
                "
              >
                <Image
                  width={100}
                  height={100}
                  unoptimized
                  src={p.user.avatar || "/default-avatar.png"}
                  alt={p.user.name}
                  className="w-8 h-8 rounded-full object-cover border border-gray-700"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-200 truncate">
                    {p.user.name}
                  </p>
                  <p className="text-[10px] text-gray-500">
                    {getRoleLabel(p.role)}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      )}

      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  );
};
