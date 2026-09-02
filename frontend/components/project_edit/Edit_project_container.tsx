"use client";
import React, { use, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PrimaryInput } from "../ui/PrimaryInput";
import { PrimarySelectInput } from "../ui/PrimarySelect";
import { PrimaryButton } from "../ui/PrimaryButton";
import {
  useUpdateProject,
} from "@/api/project/project.hooks";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {  UpdateProjectSchema, ProjectUpdateFormData } from "@/schemas/project.schema";

import { FiArrowLeft, FiCode, FiSave, FiStar, FiUsers } from "react-icons/fi";
import { MarkdownEditor } from "../project_create/MarkdownEditor";
import { Project, ProjectCreate } from "@/types/project";

const levelOptions = [
  { value: "JUNIOR", label: "Junior " },
  { value: "MIDDLE", label: "Middle " },
  { value: "SENIOR", label: "Senior " },
];

const areaOptions = [
  { value: "WEB", label: "Веб-разработка" },
  { value: "Mobile", label: "Мобильная разработка" },
  { value: "Desktop", label: "Десктопные приложения" },
  { value: "SPA", label: "SPA" },
  { value: "PWA", label: "PWA" },
  { value: "UI/UX", label: "UI/UX дизайн" },

  // Backend
  { value: "Backend", label: "API разработка" },

  // DevOps
  { value: "DevOps", label: "DevOps" },
  { value: "Cloud", label: "Облачные технологии" },
  { value: "CI/CD", label: "CI/CD" },
  { value: "Security", label: "Безопасность" },

  // AI & Data
  { value: "AI", label: "Искусственный интеллект" },
  { value: "MachineLearning", label: "Машинное обучение" },
  { value: "DataScience", label: "Data Science" },
  { value: "BigData", label: "Big Data" },
  { value: "Analytics", label: "Аналитика данных" },

  { value: "GameDev", label: "Разработка игр" },

  { value: "QA", label: "Тестирование" },
  { value: "Automation", label: "Автоматизация тестирования" },

  { value: "Blockchain", label: "Блокчейн" },
];

export const EditProjectContainer = ({
  projectData,
}: {
  projectData: Project;
}) => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
    setError,
    setValue,
  } = useForm<ProjectUpdateFormData>({
    resolver: zodResolver(UpdateProjectSchema),
    mode: "onChange",
    defaultValues: {
      name: projectData.name,
      description: projectData.description,
      techStack: projectData.techStack,
      area: projectData.area,
      githubUrl: projectData.githubUrl,
      maxTeamCount: projectData.maxTeamCount,
    },
  });

  const updateProject = useUpdateProject();

  const onSubmit = async (data: Partial<ProjectCreate>) => {
    await updateProject.mutateAsync({
      data,
      projectId: String(projectData.id),
    });
    router.back()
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
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-500/20">
              <FiCode className="w-6 h-6 text-blue-400" />
            </div>
            Редактирование проекта
          </h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Основная информация */}
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 overflow-hidden">
            <div className="p-6 border-b border-gray-800">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <FiStar className="w-5 h-5 text-yellow-400" />
                Основная информация
              </h2>
            </div>

            <div className="p-6 space-y-6">
              <div className="flex flex-col lg:flex-row gap-5">
                <PrimaryInput
                  label="Название проекта"
                  placeholder="Например: E-commerce платформа"
                  error={errors.name?.message}
                  {...register("name")}
                  showErrorText={false}
                />
                <PrimaryInput
                  label="Технологии (через запятую)"
                  placeholder="React, TypeScript, Next.js"
                  error={errors.techStack?.message}
                  {...register("techStack")}
                  showErrorText={false}
                />
              </div>

              <MarkdownEditor
                label="Описание проекта"
                value={watch("description")}
                onChange={(val) => setValue("description", val)}
                error={errors.description?.message}
              />
            </div>
          </div>

          {/* Настройки проекта */}
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 overflow-hidden">
            <div className="p-6 border-b border-gray-800">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <FiUsers className="w-5 h-5 text-blue-400" />
                Настройки проекта
              </h2>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
              <PrimarySelectInput
                label="Уровень"
                title="level"
                options={levelOptions}
                value={watch("level")}
                {...register("level")}
              />

              <PrimaryInput
                label="Количество участников"
                type="number"
                {...register("maxTeamCount", { valueAsNumber: true })}
                error={errors.maxTeamCount?.message}
                showErrorText={false}
              />

              <PrimaryInput
                type="url"
                label="Ссылка на репозиторий"
                error={errors.githubUrl?.message}
                {...register("githubUrl")}
                showErrorText={false}
              />

              <PrimarySelectInput
                label="Область разработки"
                title="Область разработки"
                options={areaOptions}
                value={watch("area")}
                required
                {...register("area")}
              />
            </div>
          </div>

          {/* Кнопки действий */}
          <div className="flex gap-4 pt-4">
            <PrimaryButton type="button" variant="gray_800" className="flex-1">
              <p>Отмена</p>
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
                  Сохранить проект
                </>
              )}
            </PrimaryButton>
          </div>
        </form>
      </div>
    </div>
  );
};