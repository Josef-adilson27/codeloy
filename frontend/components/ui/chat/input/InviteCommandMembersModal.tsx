"use client";

import { useInviteCommandMembers } from "@/api/comand-chat_api/command-chat.hooks";
import { CommandChatSearchUser } from "@/api/comand-chat_api/types";
import { useClickOutside } from "@/hooks/dom/useClickOutside";
import { useRef, useState } from "react";
import { FiUserPlus, FiX } from "react-icons/fi";
import { MultipleUserSearchSelect } from "../../selects/MultipleUserSearchSelect";


interface InviteCommandMembersModalProps {
  groupId: string;
  groupName: string;
  isOpen: boolean;
  onClose: () => void;
}

export const InviteCommandMembersModal = ({
  groupId,
  groupName,
  isOpen,
  onClose,
}: InviteCommandMembersModalProps) => {
  const [selectedUsers, setSelectedUsers] = useState<CommandChatSearchUser[]>(
    [],
  );
  const [message, setMessage] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);

  useClickOutside(modalRef, isOpen, onClose);
  const inviteMutation = useInviteCommandMembers(groupId);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedUsers.length === 0) return;

    await inviteMutation.mutateAsync({
      userIds: selectedUsers.map((u) => u.id),
      message: message.trim() || undefined,
    });

    setSelectedUsers([]);
    setMessage("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div
        ref={modalRef}
        className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-900 shadow-2xl overflow-visible"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
              <FiUserPlus className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-white truncate">
                Пригласить в «{groupName}»
              </h3>
              <p className="text-[11px] text-gray-400">
                Найдите участников по имени и отправьте приглашение
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition"
            aria-label="Закрыть"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <MultipleUserSearchSelect
            groupId={groupId}
            selectedUsers={selectedUsers}
            onChange={setSelectedUsers}
          />

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5">
              Сопроводительное сообщение (необязательно)
            </label>
            <input
              type="text"
              maxLength={300}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Присоединяйся к обсуждению команды"
              className="w-full px-3.5 py-2 rounded-xl bg-gray-950/70 border border-gray-700/70 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-gray-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-gray-300 hover:bg-gray-800 transition"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={selectedUsers.length === 0 || inviteMutation.isPending}
              className="px-4 py-2 rounded-xl text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {inviteMutation.isPending ? "Отправка..." : "Отправить приглашения"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
