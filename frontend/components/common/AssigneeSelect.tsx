"use client";

import { ProjectParticipant } from "@/api/project/types";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { FiSearch, FiUser, FiX } from "react-icons/fi";
import Image from "next/image";
import { getRoleLabel } from "../ui/chat/input/utils";
import { useClickOutside } from "@/hooks/dom/useClickOutside";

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

  const activeParticipants = useMemo(
    () => (participants ?? []).filter((p) => p.status === "ACTIVE" && p.user),
    [participants],
  );

  const selected = useMemo(
    () => activeParticipants.find((p) => p.userId === value) ?? null,
    [activeParticipants, value],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return activeParticipants;
    return activeParticipants.filter((p) =>
      p.user.name.toLowerCase().includes(q),
    );
  }, [activeParticipants, query]);

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
    setQuery("");
  }, []);

  useClickOutside(containerRef, isOpen, closeDropdown);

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
    <div ref={containerRef} className="relative flex flex-col gap-1.5 w-full">
      <label className="text-sm font-medium text-gray-300 pl-0.5 flex items-center gap-1.5">
        <FiUser className="w-4 h-4 text-gray-400 shrink-0" />
        <span>Исполнитель</span>
        <span className="text-gray-500 font-normal text-xs">(опционально)</span>
      </label>

      {selected ? (
        <div className="flex items-center gap-2.5 min-h-[42px] bg-[var(--input-primary-bg)] border border-gray-700/80 rounded-xl px-3.5 py-2">
          <div className="flex-1 min-w-0">
            <p className="text-sm text-white truncate">{selected.user.name}</p>
          </div>
          <button
            type="button"
            onClick={handleClear}
            className="p-1 rounded-md text-gray-400 hover:text-white hover:bg-gray-700/50 transition cursor-pointer"
            aria-label="Сбросить исполнителя"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>
      ) : (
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
            placeholder="Выбрать из команды..."
            className={`w-full min-h-[42px] pl-10 pr-3.5 py-2.5 rounded-xl bg-[var(--input-primary-bg)] border text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 transition-all duration-200 ${
              error
                ? "border-red-500/70 focus:border-red-500 focus:ring-red-500/20"
                : "border-gray-700/80 hover:border-gray-600 focus:border-sky-500 focus:ring-sky-500/25"
            }`}
          />
        </div>
      )}

      {isOpen && !selected && (
        <div className="absolute top-full left-0 z-30 mt-2 w-full bg-gray-900 border border-gray-700 rounded-xl shadow-2xl shadow-black/50 max-h-60 overflow-y-auto custom-scroll">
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
                className="w-full flex items-center gap-3 px-3.5 py-2.5 hover:bg-gray-800/60 transition text-left cursor-pointer"
              >
                <Image
                  width={32}
                  height={32}
                  unoptimized
                  src={p.user.avatar || "/default-avatar.png"}
                  alt={p.user.name}
                  className="w-8 h-8 rounded-full object-cover border border-gray-700 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-200 truncate">
                    {p.user.name}
                  </p>
                  <p className="text-[11px] text-gray-500">
                    {getRoleLabel(p.role)}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs text-red-400 pl-0.5">
          {error}
        </p>
      )}
    </div>
  );
};
