// components/modals/InviteProjectModal.tsx
"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams } from "next/navigation";
import {
  FiUsers,
  FiChevronDown,
  FiChevronUp,
  FiCheck,
  FiInfo,
} from "react-icons/fi";
import { MdOutlineClose } from "react-icons/md";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { ModalPropsMap, useModal } from "@/contexts/ModalContext";
import { useProjects } from "@/contexts/ProjectContext";

import { LEVEL_LABELS } from "../filter_searching/dynamic_pages/project_profile/requiredRoles/RequiredRolesList";
import { useCreateProjectJoinInvitationByTeamlead } from "@/api/join_invitations/inviting.hooks";
import { UserPosition } from "@/api/join_invitations/types";


type Level = "JUNIOR" | "MIDDLE" | "SENIOR";

type DeveloperRequirement = {
  id: string;
  position: string;
  level: Level;
  techStack: string[];
  count: number;
  requirements: string;
};

// ============================================
// МАППИНГ РОЛЕЙ
// ============================================

const ROLE_NAMES: Record<string, string> = {
  frontend: "Frontend разработчик",
  backend: "Backend разработчик",
  fullstack: "Fullstack разработчик",
  designer: "Дизайнер",
  qa: "QA инженер",
  devops: "DevOps",
  analyst: "Аналитик",
  teamlead: "Тимлид",
  mentor: "Ментор",
  developer: "Разработчик",
};

const getRoleDisplayName = (position: string): string =>
  ROLE_NAMES[position] || position.charAt(0).toUpperCase() + position.slice(1);

// ============================================
// КОМПОНЕНТ
// ============================================

type Props = ModalPropsMap["invite"] & { onClose: () => void };

export const InviteProjectModal = ({ onClose }: Props) => {
  const params = useParams();
  const userId = params?.id as string;

  const inviteUser = useCreateProjectJoinInvitationByTeamlead();
  const isSubmitting = inviteUser.isPending;

  const { closeModal } = useModal();

  const handleClose = () => {
    closeModal("invite");
  };

  const { projects, activeProject } = useProjects();

  // ============================================
  // СОСТОЯНИЯ
  // ============================================
  const [selectedProjectId, setSelectedProjectId] = useState<
    string | undefined
  >(activeProject?.id);
  const [selectedRequirementId, setSelectedRequirementId] = useState<
    string | null
  >(null);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  // ============================================
  // ТРЕБОВАНИЯ ВЫБРАННОГО ПРОЕКТА
  // ============================================
  const requirements: DeveloperRequirement[] = useMemo(() => {
    if (!selectedProjectId) return [];
    return (
      projects?.find((p) => p.id === selectedProjectId)?.requiredRoles || []
    );
  }, [selectedProjectId, projects]);

  // Только те позиции, где реально есть свободные места —
  // дальше везде используем этот список, чтобы не дублировать фильтр count > 0
  const availableRequirements = useMemo(
    () => requirements.filter((req) => req.count > 0),
    [requirements],
  );

  // ============================================
  // ГРУППИРОВКА ПО РОЛИ (для отображения в дропдауне)
  // ============================================
  const groupedRequirements = useMemo(() => {
    const groups: Record<string, DeveloperRequirement[]> = {};
    availableRequirements.forEach((req) => {
      (groups[req.position] ??= []).push(req);
    });
    return groups;
  }, [availableRequirements]);

  // Выбранная позиция — вычисляем один раз через useMemo, не через функцию при рендере
  const selectedReq = useMemo(
    () => requirements.find((r) => r.id === selectedRequirementId) || null,
    [requirements, selectedRequirementId],
  );

  // ============================================
  // ВЫБОР ПРОЕКТА
  // ============================================
  const handleSelectProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    setSelectedRequirementId(null);
    setIsRoleDropdownOpen(false);
  };

  // ============================================
  // ВЫБОР КОНКРЕТНОЙ ПОЗИЦИИ (по уникальному id, а не по роли!)
  // ============================================
  const handleSelectRequirement = (requirementId: string) => {
    setSelectedRequirementId(requirementId);
    setIsRoleDropdownOpen(false);
  };

  // ============================================
  // ОТПРАВКА ПРИГЛАШЕНИЯ
  // ============================================
  const handleSubmit = async () => {
    if (!userId || !selectedProjectId || !selectedReq) return;
  
    await inviteUser.mutateAsync({
      receiverId: userId,
      projectId: selectedProjectId,
      position: selectedReq.position as UserPosition,
      level: selectedReq.level,
    });

    handleClose();
  };

  if (!projects || projects.length === 0) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
        <div className="card-modal max-w-md w-full mx-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <FiUsers className="w-5 h-5 text-blue-400" />
              Пригласить в проект
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition p-1"
            >
              <MdOutlineClose className="w-5 h-5" />
            </button>
          </div>
          <div className="text-center py-8 text-gray-400">
            <p>У вас нет активных проектов</p>
            <p className="text-sm mt-1">
              Создайте проект, чтобы приглашать участников
            </p>
          </div>
          <PrimaryButton
            variant="gray_800"
            className="w-full"
            onClick={onClose}
          >
            Закрыть
          </PrimaryButton>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl animate-fade-zoom max-h-[90vh] overflow-y-auto">
        {/* Заголовок */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <FiUsers className="w-5 h-5 text-blue-400" />
              Пригласить в проект
            </h3>
            <p className="text-sm text-gray-400 mt-0.5">
              Выберите проект и роль для приглашения
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition p-1"
          >
            <MdOutlineClose className="w-5 h-5" />
          </button>
        </div>

        {/* Шаг 1: проект */}
        <div className="mb-4">
          <label className="text-sm text-gray-400 block mb-1.5">Проект</label>
          <div className="space-y-2 max-h-40 overflow-y-auto custom-scroll">
            {projects.map((project) => {
              const isSelected = selectedProjectId === project.id;
              const hasOpenSlots = project.requiredRoles?.some(
                (r: DeveloperRequirement) => r.count > 0,
              );

              return (
                <button
                  key={project.id}
                  onClick={() => handleSelectProject(project.id)}
                  disabled={!hasOpenSlots}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center justify-between
                    ${isSelected ? "bg-blue-600/20 border-2 border-blue-500 text-white" : "bg-gray-800/50 border-2 border-transparent text-gray-300 hover:bg-gray-700/50"}
                    ${!hasOpenSlots ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  <span className="font-medium">{project.name}</span>
                  <div className="flex items-center gap-2">
                    {!hasOpenSlots && (
                      <span className="text-xs text-yellow-500">Нет мест</span>
                    )}
                    {isSelected && (
                      <span className="text-blue-400 text-sm font-medium">
                        Выбрано
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Шаг 2: роль + уровень (одна конкретная позиция по id) */}
        {selectedProjectId && availableRequirements.length > 0 && (
          <div className="mb-4">
            <label className="text-sm text-gray-400 block mb-1.5">
              Роль в проекте
            </label>
            <div className="relative">
              <button
                onClick={() => setIsRoleDropdownOpen((open) => !open)}
                className={`w-full px-4 py-2.5 text-left rounded-xl transition-all duration-200 flex items-center justify-between
                  ${selectedReq ? "bg-blue-600/20 border-2 border-blue-500 text-white" : "bg-gray-800/50 border-2 border-gray-700 text-gray-300 hover:bg-gray-700/50"}`}
              >
                <span>
                  {selectedReq
                    ? `${getRoleDisplayName(selectedReq.position)} · ${LEVEL_LABELS[selectedReq.level] || selectedReq.level} (${selectedReq.count} мест)`
                    : "Выберите роль"}
                </span>
                {isRoleDropdownOpen ? (
                  <FiChevronUp className="w-4 h-4" />
                ) : (
                  <FiChevronDown className="w-4 h-4" />
                )}
              </button>

              {isRoleDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-full bg-gray-800 border border-gray-700 rounded-xl shadow-lg z-20 max-h-60 overflow-y-auto custom-scroll">
                  {Object.entries(groupedRequirements).map(([position, reqs]) => (
                    <div
                      key={position}
                      className="border-b border-gray-700/30 last:border-0"
                    >
                      <div className="px-4 py-2 text-xs font-medium text-gray-500 bg-gray-800/50">
                        {getRoleDisplayName(position)}
                      </div>
                      {reqs.map((req, idx) => {
                        // Важно: сравниваем по уникальному req.id, а не по req.role —
                        // именно это и обеспечивает выбор ОДНОЙ конкретной позиции (уровня)
                        const isSelected = selectedRequirementId === req.id;

                        return (
                          <button
                            key={idx}
                            onClick={() => handleSelectRequirement(req.id)}
                            className={`w-full px-4 py-2.5 text-left transition-colors flex items-center justify-between
                              ${isSelected ? "bg-blue-600/20 text-blue-400" : "text-gray-300 hover:bg-gray-700/50"}`}
                          >
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">
                                  Уровень:{" "}
                                  {LEVEL_LABELS[req.level] || req.level}
                                </span>
                                <span className="text-xs text-gray-500">
                                  ({req.count} мест)
                                </span>
                              </div>
                              {req.techStack?.length > 0 && (
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {req.techStack.slice(0, 3).map((tech) => (
                                    <span
                                      key={tech}
                                      className="px-1.5 py-0.5 text-[9px] bg-gray-700/50 rounded text-gray-400"
                                    >
                                      {tech}
                                    </span>
                                  ))}
                                  {req.techStack.length > 3 && (
                                    <span className="px-1.5 py-0.5 text-[9px] text-gray-500">
                                      +{req.techStack.length - 3}
                                    </span>
                                  )}
                                </div>
                              )}
                              {req.requirements && (
                                <p className="text-[10px] text-gray-500 mt-1 truncate">
                                  {req.requirements}
                                </p>
                              )}
                            </div>
                            {isSelected && (
                              <FiCheck className="w-4 h-4 text-blue-400 ml-2 flex-shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Инфо о выбранной позиции */}
        {selectedReq && (
          <div className="mb-4 p-3 bg-gray-800/30 border border-gray-700/30 rounded-xl">
            <div className="flex items-start gap-2">
              <FiInfo className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white">
                  {getRoleDisplayName(selectedReq.position)}
                  <span className="text-gray-400 text-xs ml-2">
                    Уровень:{" "}
                    {LEVEL_LABELS[selectedReq.level] || selectedReq.level}
                  </span>
                </p>
                {selectedReq.requirements && (
                  <p className="text-xs text-gray-400 mt-1">
                    {selectedReq.requirements}
                  </p>
                )}
                {selectedReq.techStack?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {selectedReq.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[10px] bg-gray-800/50 rounded-full text-gray-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <p className="text-xs text-gray-500 mt-2">
                  Осталось мест: {selectedReq.count}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Кнопки */}
        <div className="flex gap-3">
          <PrimaryButton
            variant="gray_800"
            className="flex-1"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Отмена
          </PrimaryButton>

          <PrimaryButton
            className="flex items-center gap-2 flex-1"
            onClick={handleSubmit}
            disabled={isSubmitting || !selectedProjectId || !selectedReq}
          >
            {isSubmitting ? (
              <>Отправка...</>
            ) : (
              <>
                <FiUsers className="w-4 h-4" />
                Пригласить
              </>
            )}
          </PrimaryButton>
        </div>

        {/* Список свободных мест */}
        {selectedProjectId && availableRequirements.length > 0 && (
          <div className="mt-3 text-xs text-gray-500 text-center">
            {availableRequirements
              .map(
                (req) =>
                  `${getRoleDisplayName(req.position)} (${LEVEL_LABELS[req.level] || req.level}) — ${req.count} мест`,
              )
              .join(" • ")}
          </div>
        )}
      </div>
    </div>
  );
};
