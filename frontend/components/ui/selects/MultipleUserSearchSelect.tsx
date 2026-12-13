"use client";


import { useSearchCommandUsers } from "@/api/comand-chat_api/command-chat.hooks";
import { CommandChatSearchUser } from "@/api/comand-chat_api/types";
import { useDebounce } from "@/hooks/data/useDebounce";
import { useClickOutside } from "@/hooks/dom/useClickOutside";
import Image from "next/image";
import { useRef, useState } from "react";
import { FiCheck, FiSearch, FiUsers, FiX } from "react-icons/fi";
import { getRoleLabel } from "../../dashboards/admin/constants";
import { getRoleBadgeClass } from "../chat/input/utils";

interface MultipleUserSearchSelectProps {
  selectedUsers: CommandChatSearchUser[];
  onChange: (users: CommandChatSearchUser[]) => void;
  groupId?: string;
  placeholder?: string;
}

export const MultipleUserSearchSelect = ({
  selectedUsers,
  onChange,
  groupId,
  placeholder = "Поиск участников по имени...",
}: MultipleUserSearchSelectProps) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const debouncedQuery = useDebounce(query, 250);
  useClickOutside(containerRef, isOpen, () => setIsOpen(false));

  const { data: users = [], isLoading } = useSearchCommandUsers(
    debouncedQuery,
    groupId,
    isOpen,
  );

  const selectedIds = new Set(selectedUsers.map((u) => u.id));

  const handleToggle = (user: CommandChatSearchUser) => {
    if (user.memberStatus === "MEMBER" || user.memberStatus === "PENDING") {
      return;
    }

    if (selectedIds.has(user.id)) {
      onChange(selectedUsers.filter((u) => u.id !== user.id));
    } else {
      onChange([...selectedUsers, user]);
    }
  };

  const handleRemoveChip = (userId: string) => {
    onChange(selectedUsers.filter((u) => u.id !== userId));
  };

  return (
    <div ref={containerRef} className="relative space-y-2.5">
      <div
        onClick={() => setIsOpen(true)}
        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border transition bg-gray-950/70 ${
          isOpen
            ? "border-blue-500/60 ring-2 ring-blue-500/15"
            : "border-gray-700/70 hover:border-gray-600"
        }`}
      >
        <FiSearch className="w-4 h-4 text-gray-400 shrink-0" />
        <input
          type="text"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setQuery("");
            }}
            className="text-gray-500 hover:text-gray-300 p-0.5 transition"
            aria-label="Очистить поиск"
          >
            <FiX className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Выбранные участники */}
      {selectedUsers.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {selectedUsers.map((u) => (
            <div
              key={u.id}
              className="inline-flex items-center gap-1.5 pl-1.5 pr-2 py-1 rounded-lg bg-blue-600/15 border border-blue-500/30 text-xs text-blue-200"
            >
              {u.avatar ? (
                <Image
                  src={u.avatar}
                  alt={u.name}
                  width={18}
                  height={18}
                  unoptimized
                  className="w-4.5 h-4.5 rounded-full object-cover"
                />
              ) : (
                <span className="w-4.5 h-4.5 rounded-full bg-blue-800/70 text-[9px] font-semibold flex items-center justify-center">
                  {u.name.slice(0, 2).toUpperCase()}
                </span>
              )}
              <span className="truncate max-w-[140px]">{u.name}</span>
              <button
                type="button"
                onClick={() => handleRemoveChip(u.id)}
                className="text-blue-300/70 hover:text-white transition"
                aria-label={`Убрать ${u.name}`}
              >
                <FiX className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Выпадающий список */}
      {isOpen && (
        <div className="absolute left-0 right-0 z-30 mt-1 rounded-xl border border-gray-700/80 bg-gray-900/95 backdrop-blur-md shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between px-3 py-2 border-b border-gray-800/80 text-[11px] text-gray-400">
            <span className="flex items-center gap-1.5">
              <FiUsers className="w-3.5 h-3.5 text-blue-400" />
              {debouncedQuery
                ? "Результаты поиска"
                : "Ваша команда и пользователи"}
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-300 transition"
            >
              Закрыть
            </button>
          </div>

          <div className="max-h-60 overflow-y-auto custom-scroll divide-y divide-gray-800/50">
            {isLoading && (
              <div className="py-6 text-center text-xs text-gray-400">
                Поиск пользователей...
              </div>
            )}

            {!isLoading && users.length === 0 && (
              <div className="py-6 text-center text-xs text-gray-500">
                Пользователи с таким именем не найдены
              </div>
            )}

            {!isLoading &&
              users.map((user) => {
                const isSelected = selectedIds.has(user.id);
                const isUnavailable =
                  user.memberStatus === "MEMBER" ||
                  user.memberStatus === "PENDING";
                const roleLabel = getRoleLabel(user.role);

                return (
                  <button
                    key={user.id}
                    type="button"
                    disabled={isUnavailable}
                    onClick={() => handleToggle(user)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left transition ${
                      isUnavailable
                        ? "opacity-55 cursor-not-allowed bg-gray-900/40"
                        : isSelected
                          ? "bg-blue-600/15 hover:bg-blue-600/20 cursor-pointer"
                          : "hover:bg-gray-800/60 cursor-pointer"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {user.avatar ? (
                        <Image
                          src={user.avatar}
                          alt={user.name}
                          width={32}
                          height={32}
                          unoptimized
                          className="w-8 h-8 rounded-full object-cover shrink-0 border border-gray-700"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-blue-950/70 border border-blue-800/40 flex items-center justify-center text-[11px] font-semibold text-blue-200 shrink-0">
                          {user.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}

                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-medium text-white truncate">
                            {user.name}
                          </span>
                          {roleLabel && (
                            <span
                              className={`text-[9px] px-1.5 py-px rounded-sm border ${getRoleBadgeClass(
                                user.role,
                              )}`}
                            >
                              {roleLabel}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-gray-500 truncate">
                          {user.specialization || "Участник платформы"}
                          {user.isTeammate && (
                            <span className="text-emerald-400/90">
                              {" "}
                              · В вашей команде
                            </span>
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {user.memberStatus === "MEMBER" ? (
                        <span className="text-[10px] text-gray-400">
                          В группе
                        </span>
                      ) : user.memberStatus === "PENDING" ? (
                        <span className="text-[10px] text-amber-400">
                          Приглашён
                        </span>
                      ) : (
                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center border transition ${
                            isSelected
                              ? "bg-blue-600 border-blue-500 text-white"
                              : "border-gray-600 text-transparent"
                          }`}
                        >
                          <FiCheck className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
};
