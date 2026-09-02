"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Link from "next/link";
import { MarkdownEditor } from "./MarkdownEditor";

import { PrimaryInput } from "../ui/PrimaryInput";
import { PrimarySelectInput } from "../ui/PrimarySelect";
import { PrimaryButton } from "../ui/PrimaryButton";

import { useCreateProject } from "@/api/project/project.hooks";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ProjectCreateFormData,
  CreateProjectSchema,
} from "@/schemas/project.schema";

import {
  FiAlertCircle,
  FiArrowLeft,
  FiCode,
  FiSave,
  FiStar,
  FiUsers,
} from "react-icons/fi";

import {
  DeveloperRoleReqiuredForProject,
  DeveloperRolesCreator,
} from "./DeveloperRolesCreator";
import { Project } from "@/api/project/types";

export const CreateProjectContainer = () => {
  const router = useRouter();

  const areaOptions = [
    // Frontend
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

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
    setError,
    setValue,
  } = useForm<ProjectCreateFormData>({
    resolver: zodResolver(CreateProjectSchema),
    mode: "onChange",
  });

  const createProject = useCreateProject();
  const [roles, setRoles] = useState<DeveloperRoleReqiuredForProject[]>([]);

  const onSubmit = async (data: ProjectCreateFormData) => {
    const rolesWithoutId = roles.map(({ id, ...rest }) => rest);

    const payload = {
      ...data,
      requiredRoles: rolesWithoutId,
    };

    await createProject.mutateAsync(payload);
    router.back();
  };

  const projects: Project[] = [];
  const userProjectsCount = projects?.length ?? 0;
  const canCreateProject = userProjectsCount < 3;

  const handleSave = (savedRoles: DeveloperRoleReqiuredForProject[]) => {
    setRoles(savedRoles);
    setValue("requiredRoles", savedRoles);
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
            Создание нового проекта
          </h1>
          <p className="text-gray-400">
            Заполните информацию о проекте. Поля, отмеченные *, обязательны для
            заполнения.
          </p>
        </div>

        {/* Предупреждение о лимите проектов */}
        {!canCreateProject && (
          <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl flex items-center gap-3">
            <FiAlertCircle className="w-5 h-5 text-yellow-500" />
            <p className="text-yellow-500">
              Вы достигли лимита в 3 проекта. Чтобы создать новый проект,
              завершите или удалите один из существующих.
            </p>
          </div>
        )}

        {/* Индикатор количества проектов */}
        <div className="mb-6 flex items-center gap-3">
          <div className="text-sm text-gray-400">
            Создано проектов:
            <span className="text-white font-semibold ml-1">
              {userProjectsCount}
            </span>
            <span className="text-gray-500"> / 3</span>
          </div>
          <div className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-6 h-1.5 rounded-full ${
                  i <= userProjectsCount ? "bg-blue-500" : "bg-gray-700"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Отображение ошибки лимита */}
        {errors.root && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
            {errors.root.message}
          </div>
        )}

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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                Разработчики
              </h2>
            </div>

            <div className="p-5">
              <DeveloperRolesCreator  onSave={handleSave} />
            </div>
          </div>

          {/* Кнопки действий */}
          <div className="flex gap-4 pt-4">
            <PrimaryButton
              type="button"
              variant="gray_800"
              onClick={() => router.back()}
              className="flex-1"
            >
              <p>Отмена</p>
            </PrimaryButton>
            <PrimaryButton
              type="submit"
              variant="primary"
              disabled={createProject.isPending || !canCreateProject}
              className="flex-1"
            >
              {createProject.isPending ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <FiSave className="w-5 h-5" />
                  Создать проект
                </>
              )}
            </PrimaryButton>
          </div>
        </form>
      </div>
    </div>
  );
};
