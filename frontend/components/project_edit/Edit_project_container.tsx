"use client";
import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  FiArrowLeft,
  FiCode,
  FiSave,
  FiStar,
  FiUsers,
} from "react-icons/fi";

import { PrimaryInput } from "../ui/PrimaryInput";
import { PrimaryButton } from "../ui/PrimaryButton";
import { PrimaryTextarea } from "../ui/PrimaryTextarea";
import { PrimarySelectInput } from "../ui/inputs/PrimarySelectInput";
import { DeveloperRolesCreator } from "../project_create/requireRolesCreate/DeveloperRolesCreator";
import { areaOptions } from "../project_create/constants";
import { useUpdateProject } from "@/api/project/project.hooks";
import { DeveloperRoleReqiuredForProject, Project } from "@/api/project/types";
import {
  ProjectUpdateFormData,
  UpdateProjectSchema,
} from "@/schemas/project.schema";

const normalizeTechStack = (techStack?: string[] | string): string => {
  if (Array.isArray(techStack)) {
    return techStack.join(", ");
  }
  return techStack ?? "";
};

const normalizeRoles = (
  roles?: DeveloperRoleReqiuredForProject[],
): DeveloperRoleReqiuredForProject[] => {
  if (!Array.isArray(roles)) return [];
  return roles.map((r) => ({
    ...r,
    techStack: Array.isArray(r.techStack) ? r.techStack : [],
    count: Number(r.count ?? 1),
    filledCount: Number(r.filledCount ?? 0),
    requirements: r.requirements ?? "",
  }));
};

const resolveAreaValue = (area?: string): string => {
  if (!area) return areaOptions[0].value;
  const matched = areaOptions.find(
    (option) => option.value.toLowerCase() === area.trim().toLowerCase(),
  );
  return matched ? matched.value : area.trim();
};

export const EditProjectContainer = ({
  projectData,
}: {
  projectData: Project;
}) => {

  const router = useRouter();
  const updateProject = useUpdateProject();

  const resolvedArea = useMemo(
    () => resolveAreaValue(projectData.area),
    [projectData.area],
  );

  const resolvedAreaOptions = useMemo(() => {
    const exists = areaOptions.some((o) => o.value === resolvedArea);
    return exists
      ? areaOptions
      : [{ value: resolvedArea, label: resolvedArea }, ...areaOptions];
  }, [resolvedArea]);


  const initialRoles = useMemo(
    () => normalizeRoles(projectData.requiredRoles),
    [projectData.requiredRoles],
  );

  const [roles, setRoles] =
    useState<DeveloperRoleReqiuredForProject[]>(initialRoles);

  const formValues = useMemo<ProjectUpdateFormData>(
    () => ({
      name: projectData.name ?? "",
      description: projectData.description ?? "",
      techStack: normalizeTechStack(projectData.techStack),
      area: resolvedArea,
      githubUrl: projectData.githubUrl ?? "",
      liveUrl: projectData.liveUrl ?? "",
      requiredRoles: initialRoles,
    }),
    [projectData, resolvedArea, initialRoles],
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm<ProjectUpdateFormData>({
    resolver: zodResolver(UpdateProjectSchema),
    mode: "onChange",
    defaultValues: formValues,
    values: formValues,
  });

  useEffect(() => {
    setRoles(initialRoles);
  }, [initialRoles]);

  const handleSaveRequiredRoles = (
    savedRoles: DeveloperRoleReqiuredForProject[],
  ) => {
    setRoles(savedRoles);
    setValue("requiredRoles", savedRoles, { shouldValidate: true });
  };

  const onSubmit = async (data: ProjectUpdateFormData) => {

    const rolesPayload = roles.map((role) => ({
      position: role.position,
      level: role.level,
      techStack: role.techStack,
      count: Number(role.count),
      filledCount: Number(role.filledCount ?? 0),
      requirements: role.requirements ?? "",
    }));

    await updateProject.mutateAsync({
      data: {
        name: data.name,
        description: data.description,
        techStack: data.techStack,
        area: data.area,
        githubUrl: data.githubUrl,
        liveUrl: data.liveUrl || null,
        requiredRoles: rolesPayload,
      },
      projectId: String(projectData.id),
    });

    router.back();
  };

  const onInvalid = () => {
    toast.error("Проверьте корректность заполнения полей формы");
  };

  return (
    <div className="min-h-screen w-full">
      <div className="p-3">
        {/* Навигация назад */}
        <div className="mb-6">
          <Link
            href="/profile"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            Назад к проектам
          </Link>
        </div>

        {/* Заголовок */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-500/20 shrink-0">
              <FiCode className="w-6 h-6 text-blue-400" />
            </div>
            Редактирование проекта
          </h1>
          <p className="text-gray-400">
            Обновите информацию о проекте. Поля, отмеченные *, обязательны для
            заполнения.
          </p>
        </div>

        {errors.root && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
            {errors.root.message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="space-y-6">
          {/* Основная информация */}
          <div className="card-primary overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-gray-800/70">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <FiStar className="w-5 h-5 text-yellow-400" />
                Основная информация
              </h2>
            </div>

            <div className="p-4 sm:p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <PrimaryInput
                  label="Название проекта *"
                  placeholder="Например: E-commerce платформа"
                  error={errors.name?.message}
                  {...register("name")}
                />
                <PrimaryInput
                  label="Технологии (через запятую) *"
                  placeholder="React, TypeScript, Next.js"
                  error={errors.techStack?.message}
                  {...register("techStack")}
                />
                <PrimaryInput
                  type="url"
                  label="Ссылка на репозиторий *"
                  placeholder="https://github.com/username/repo"
                  error={errors.githubUrl?.message}
                  {...register("githubUrl")}
                />
                <PrimarySelectInput
                  label="Область разработки *"
                  title="Область разработки"
                  options={resolvedAreaOptions}
    
                  {...register("area")}
                />
              </div>

              <PrimaryInput
                type="url"
                label="Ссылка на сайт / демо (необязательно)"
                placeholder="https://example.com"
                error={errors.liveUrl?.message}
                {...register("liveUrl")}
              />

              <PrimaryTextarea
                label="Описание проекта"
                placeholder="Опишите проект подробнее"
                className="w-full px-3 py-2 h-50 input-primary"
                error={errors.description?.message}
                {...register("description")}
              />
            </div>
          </div>

          {/* Разработчики */}
          <div className="card-primary">
            <div className="p-4 sm:p-6 border-b border-gray-800/70">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <FiUsers className="w-5 h-5 text-blue-400" />
                Разработчики
              </h2>
            </div>

            <div className="p-4 sm:p-5">
              <DeveloperRolesCreator
                initialRoles={initialRoles}
                onSave={handleSaveRequiredRoles}
              />
              {errors.requiredRoles?.message && (
                <p className="text-red-400 text-xs mt-3">
                  {errors.requiredRoles.message}
                </p>
              )}
            </div>
          </div>

          {/* Кнопки действий */}
          <div className="flex flex-col-reverse sm:flex-row gap-4 pt-4">
            <PrimaryButton
              type="button"
              variant="gray_800"
              onClick={() => router.back()}
              className="flex-1"
            >
              <span>Отмена</span>
            </PrimaryButton>
            <PrimaryButton
              type="submit"
              variant="primary"
              disabled={updateProject.isPending}
              className="flex-1"
            >
              {updateProject.isPending ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <FiSave className="w-5 h-5" />
                  Сохранить изменения
                </>
              )}
            </PrimaryButton>
          </div>
        </form>
      </div>
    </div>
  );
};