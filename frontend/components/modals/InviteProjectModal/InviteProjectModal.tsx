import { useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { useParams } from "next/navigation";
import { FiUsers } from "react-icons/fi";
import { MdOutlineClose } from "react-icons/md";
import { EmptyProjectsState } from "./EmptyProjectsState";
import { ProjectPicker } from "./ProjectPicker";
import { RequirementDropdown } from "./RequirementDropdown";
import { SelectedRequirementInfo } from "./SelectedRequirementInfo";
import { getRoleDisplayName } from "./roleNames";
import { ModalPropsMap, useModal } from "@/contexts/ModalContext";
import { useCreateProjectJoinInvitationByTeamlead } from "@/api/join_invitations/inviting.hooks";
import {
  DeveloperRoleReqiuredForProject,
  UserPosition,
} from "@/api/project/types";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { LEVEL_LABELS } from "@/components/project_create/requireRolesCreate/constants";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import ModalWrapper from "../ModalWrapper";

type Props = ModalPropsMap["invite"] & { onClose: () => void };

// Форма хранит только выбор пользователя (какой проект, какая конкретная
// позиция по id) — position/level всегда выводятся из выбранного requirement,
// чтобы не хранить их отдельно и не давать им разойтись с реальными данными.
type InviteFormValues = {
  projectId: string | undefined;
  requirementId: string | null;
};

export const InviteProjectModal = ({ onClose }: Props) => {
  const params = useParams();
  const userId = params?.id as string;

  const inviteUser = useCreateProjectJoinInvitationByTeamlead();
  const isSubmitting = inviteUser.isPending;

  const { closeModal } = useModal();
  const { projects, activeProject } = useAppUserData();

  const handleClose = () => {
    closeModal("invite");
  };

  const { control, watch, setValue, handleSubmit } = useForm<InviteFormValues>({
    defaultValues: {
      projectId: activeProject?.id,
      requirementId: null,
    },
  });

  const selectedProjectId = watch("projectId");
  const selectedRequirementId = watch("requirementId");

  // Требования выбранного проекта
  const requirements: DeveloperRoleReqiuredForProject[] = useMemo(() => {
    if (!selectedProjectId) return [];
    return (
      projects?.find((p) => p.id === selectedProjectId)?.requiredRoles || []
    );
  }, [selectedProjectId, projects]);

  // Только те позиции, где реально есть свободные места
  const availableRequirements = useMemo(
    () => requirements.filter((req) => req.count > 0),
    [requirements],
  );

  // Группировка по роли (для отображения в дропдауне)
  const groupedRequirements = useMemo(() => {
    const groups: Record<string, DeveloperRoleReqiuredForProject[]> = {};
    availableRequirements.forEach((req) => {
      (groups[req.position] ??= []).push(req);
    });
    return groups;
  }, [availableRequirements]);

  const selectedReq = useMemo(
    () => requirements.find((r) => r.id === selectedRequirementId) || null,
    [requirements, selectedRequirementId],
  );

  // При смене проекта сбрасываем выбранную позицию — как и раньше
  const handleSelectProject = (projectId: string) => {
    setValue("projectId", projectId);
    setValue("requirementId", null);
  };

  const onSubmit = async (data: InviteFormValues) => {
    if (!userId || !data.projectId || !selectedReq) return;

    await inviteUser.mutateAsync({
      receiverId: userId,
      projectId: data.projectId,
      position: selectedReq.position as UserPosition,
      level: selectedReq.level,
    });

    handleClose();
  };

  if (!projects || projects.length === 0) {
    return <EmptyProjectsState onClose={onClose} />;
  }

  return (
    <ModalWrapper onClose={onClose}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="card-modal w-[80%]  h-[80%] flex flex-col justify-between"
      >
        <div>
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
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-white transition p-1"
            >
              <MdOutlineClose className="w-5 h-5" />
            </button>
          </div>

          {/* Шаг 1: проект */}
          <div className="mb-4">
            <Controller
              name="projectId"
              control={control}
              render={({ field }) => (
                <ProjectPicker
                  projects={projects}
                  selectedProjectId={field.value}
                  onSelect={handleSelectProject}
                />
              )}
            />
          </div>

          {/* Шаг 2: роль + уровень (одна конкретная позиция по id) */}
          {selectedProjectId && availableRequirements.length > 0 && (
            <div className="mb-4">
              <Controller
                name="requirementId"
                control={control}
                render={({ field }) => (
                  <RequirementDropdown
                    groupedRequirements={groupedRequirements}
                    selectedReq={selectedReq}
                    selectedRequirementId={field.value}
                    onSelect={field.onChange}
                  />
                )}
              />
            </div>
          )}

          {/* Инфо о выбранной позиции */}
          {selectedReq && (
            <div className="mb-4">
              <SelectedRequirementInfo requirement={selectedReq} />
            </div>
          )}
        </div>
        <div>
          {/* Кнопки */}
          <div className="flex gap-3">
            <PrimaryButton
              type="button"
              variant="gray_800"
              className="flex-1"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Отмена
            </PrimaryButton>

            <PrimaryButton
              type="submit"
              className="flex items-center gap-2 flex-1"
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
      </form>
    </ModalWrapper>
  );
};
