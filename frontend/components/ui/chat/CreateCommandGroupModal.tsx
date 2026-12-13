"use client";
import { useCreateCommandGroup } from "@/api/comand-chat_api/command-chat.hooks";
import { CommandChatSearchUser } from "@/api/comand-chat_api/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useClickOutside } from "@/hooks/dom/useClickOutside";
import { useRef, useState } from "react";
import { FiChevronDown, FiUsers, FiX } from "react-icons/fi";
import { MultipleUserSearchSelect } from "../selects/MultipleUserSearchSelect";


interface CreateCommandGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (groupId: string) => void;
}

export const CreateCommandGroupModal = ({
  isOpen,
  onClose,
  onCreated,
}: CreateCommandGroupModalProps) => {
  const { user, projects, activeProject } = useAppUserData();
  const createMutation = useCreateCommandGroup();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [projectId, setProjectId] = useState("");
  const [selectedUsers, setSelectedUsers] = useState<CommandChatSearchUser[]>(
    [],
  );
  const [projectDropdownOpen, setProjectDropdownOpen] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const projectDropdownRef = useRef<HTMLDivElement>(null);

  useClickOutside(projectDropdownRef, projectDropdownOpen, () =>
    setProjectDropdownOpen(false),
  );
  useClickOutside(modalRef, isOpen && !projectDropdownOpen, onClose);

  if (!isOpen) return null;

  // Проекты, которыми руководит текущий тимлид
  const allProjects = [
    ...(activeProject ? [activeProject] : []),
    ...(projects || []),
  ];
  const uniqueLedProjects = Array.from(
    new Map(
      allProjects
        .filter(
          (p) =>
            p &&
            (p.teamleadCreatorId === user?.id ||
              (p as { teamleadId?: string }).teamleadId === user?.id ||
              p.participants?.some(
                (part) => part.userId === user?.id && part.role === "TEAMLEAD",
              )),
        )
        .map((p) => [p.id, p]),
    ).values(),
  );

  const selectedProject = uniqueLedProjects.find((p) => p.id === projectId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const created = await createMutation.mutateAsync({
      name: name.trim(),
      description: description.trim() || undefined,
      projectId: projectId || undefined,
      inviteeIds: selectedUsers.map((u) => u.id),
    });

    setName("");
    setDescription("");
    setProjectId("");
    setSelectedUsers([]);
    onCreated(created.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div
        ref={modalRef}
        className="w-full max-w-lg rounded-2xl border border-gray-800 bg-gray-900 shadow-2xl overflow-visible"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <FiUsers className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">
                Создать командный чат
              </h3>
              <p className="text-xs text-gray-400">
                Приглашённым участникам придёт уведомление с подтверждением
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
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5">
              Название группы <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например: Backend Sync или Core Team"
              className="w-full px-3.5 py-2.5 rounded-xl bg-gray-950/70 border border-gray-700/70 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60"
            />
          </div>

          {uniqueLedProjects.length > 0 && (
            <div ref={projectDropdownRef} className="relative">
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                Проект (необязательно)
              </label>
              <button
                type="button"
                onClick={() => setProjectDropdownOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-gray-950/70 border border-gray-700/70 text-sm text-left hover:border-gray-600 transition"
              >
                <span
                  className={selectedProject ? "text-white" : "text-gray-500"}
                >
                  {selectedProject ? selectedProject.name : "Без привязки к проекту"}
                </span>
                <FiChevronDown
                  className={`w-4 h-4 text-gray-400 transition-transform ${
                    projectDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {projectDropdownOpen && (
                <div className="absolute left-0 right-0 z-30 mt-1 rounded-xl border border-gray-700/80 bg-gray-900 shadow-xl max-h-48 overflow-y-auto custom-scroll py-1">
                  <button
                    type="button"
                    onClick={() => {
                      setProjectId("");
                      setProjectDropdownOpen(false);
                    }}
                    className={`w-full px-3.5 py-2 text-left text-xs transition ${
                      !projectId
                        ? "bg-blue-600/20 text-blue-200"
                        : "text-gray-400 hover:bg-gray-800"
                    }`}
                  >
                    Без привязки к проекту
                  </button>
                  {uniqueLedProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => {
                        setProjectId(proj.id);
                        setProjectDropdownOpen(false);
                      }}
                      className={`w-full px-3.5 py-2 text-left text-xs transition ${
                        projectId === proj.id
                          ? "bg-blue-600/20 text-blue-200"
                          : "text-gray-200 hover:bg-gray-800"
                      }`}
                    >
                      {proj.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5">
              Описание (необязательно)
            </label>
            <textarea
              rows={2}
              maxLength={300}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Кратко о цели или теме командного чата"
              className="w-full px-3.5 py-2 rounded-xl bg-gray-950/70 border border-gray-700/70 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5">
              Пригласить участников
            </label>
            <MultipleUserSearchSelect
              selectedUsers={selectedUsers}
              onChange={setSelectedUsers}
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
              disabled={!name.trim() || createMutation.isPending}
              className="px-4 py-2 rounded-xl text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {createMutation.isPending ? "Создание..." : "Создать и пригласить"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
