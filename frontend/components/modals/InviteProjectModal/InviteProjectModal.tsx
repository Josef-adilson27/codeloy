"use client";

import { useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { useParams } from "next/navigation";
import { FiUsers } from "react-icons/fi";
import { EmptyProjectsState } from "./EmptyProjectsState";
import { ProjectPicker } from "./ProjectPicker";
import { RequirementDropdown } from "./RequirementDropdown";
import { SelectedRequirementInfo } from "./SelectedRequirementInfo";
import { getRoleDisplayName } from "./roleNames";
import { ModalPropsMap } from "@/contexts/ModalContext";
import { useCreateProjectJoinInvitationByTeamlead } from "@/api/join-invitations/inviting.hooks";
import {
  DeveloperRoleReqiuredForProject,
  UserPosition,
} from "@/api/project/types";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { LEVEL_LABELS } from "@/components/project_create/requireRolesCreate/constants";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import ModalWrapper from "../ModalWrapper";

type Props = ModalPropsMap["invite"] & { onClose: () => void };

type InviteFormValues = {
  projectId: string | undefined;
  requirementId: string | null;
};

export const InviteProjectModal = ({ userId: propUserId, onClose }: Props) => {
  const params = useParams();
  const userId = propUserId || (params?.id as string);

  const inviteUser = useCreateProjectJoinInvitationByTeamlead();
  const isSubmitting = inviteUser.isPending;

  const { projects, activeProject } = useAppUserData();

  const { control, watch, setValue, handleSubmit } = useForm<InviteFormValues>({
    defaultValues: {
      projectId: activeProject?.id,
      requirementId: null,
    },
  });

  const selectedProjectId = watch("projectId");
  const selectedRequirementId = watch("requirementId");

  const requirements: DeveloperRoleReqiuredForProject[] = useMemo(() => {
    if (!selectedProjectId) return [];
    return (
      projects?.find((p) => p.id === selectedProjectId)?.requiredRoles || []
    );
  }, [selectedProjectId, projects]);

  const availableRequirements = useMemo(
    () => requirements.filter((req) => req.count > 0),
    [requirements],
  );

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

    onClose();
  };

  if (!projects || projects.length === 0) {
    return <EmptyProjectsState onClose={onClose} />;
  }

  return (
    <ModalWrapper
      title="Пригласить в проект"
      desc="Выберите проект и роль для приглашения"
      icon={FiUsers}
      size="lg"
      disableClose={isSubmitting}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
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

        {selectedProjectId && availableRequirements.length > 0 && (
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
        )}

        {selectedProjectId && availableRequirements.length === 0 && (
          <p className="text-xs text-amber-300/90 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3.5 py-2.5">
            В выбранном проекте нет свободных позиций.
          </p>
        )}

        {selectedReq && <SelectedRequirementInfo requirement={selectedReq} />}

        <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
          <PrimaryButton
            type="button"
            variant="gray_800"
            fullWidth
            onClick={onClose}
            disabled={isSubmitting}
          >
            Отмена
          </PrimaryButton>

          <PrimaryButton
            type="submit"
            fullWidth
            disabled={isSubmitting || !selectedProjectId || !selectedReq}
            loading={isSubmitting}
          >
            <FiUsers className="w-4 h-4 shrink-0" />
            <span>Пригласить</span>
          </PrimaryButton>
        </div>

        {selectedProjectId && availableRequirements.length > 0 && (
          <div className="text-xs text-gray-500 text-center">
            {availableRequirements
              .map(
                (req) =>
                  `${getRoleDisplayName(req.position)} (${LEVEL_LABELS[req.level] || req.level}) — ${req.count} мест`,
              )
              .join(" • ")}
          </div>
        )}
      </form>
    </ModalWrapper>
  );
};
