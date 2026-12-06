"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FiCheck, FiEdit2, FiUser, FiX } from "react-icons/fi";
import { toast } from "sonner";
import { useUpdateUserProfile } from "@/api/user/user.hooks";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { PrimaryInput } from "@/components/ui/PrimaryInput";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import {
  ProfileFormValues,
  profileUpdateSchema,
} from "@/schemas/upadateUser.shema";
import { ProfileSection } from "../shared/layout/ProfileSection";
import { ProfileAboutView } from "../shared/sections/ProfileAboutView";
import { formatListDisplay } from "../shared/utils";

const LEVEL_OPTIONS: { value: string; label: string }[] = [
  { value: "JUNIOR", label: "Junior" },
  { value: "MIDDLE", label: "Middle" },
  { value: "SENIOR", label: "Senior" },
  { value: "LEAD", label: "Lead" },
];

const toNumericExperience = (value?: string | number | null): number => {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const toDefaults = (
  user: ReturnType<typeof useAppUserData>["user"],
): ProfileFormValues => ({
  name: user.name ?? "",
  github: user.github ?? "",
  bio: user.bio ?? "",
  location: user.location ?? "",
  experience: toNumericExperience(user.experience),
  techStack: formatListDisplay(user.techStack),
  level: user.level ?? "JUNIOR",
  languages: formatListDisplay(user.languages),
  age: user.age ?? "",
  myWebSite: user.myWebSite ?? "",
  specialization: user.specialization ?? "",
});

export const AccountAboutSection = () => {
  const { user } = useAppUserData();
  const [isEditing, setIsEditing] = useState(false);
  const updateUserProfile = useUpdateUserProfile();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileUpdateSchema),
    mode: "onChange",
    defaultValues: toDefaults(user),
  });

  useEffect(() => {
    if (!isEditing) {
      reset(toDefaults(user));
    }
  }, [user, isEditing, reset]);

  const handleCancel = () => {
    reset(toDefaults(user));
    setIsEditing(false);
  };

  const onSave = async (data: ProfileFormValues) => {
    try {
      const normalizedExperience =
        typeof data.experience === "number" && Number.isFinite(data.experience)
          ? Math.max(0, Math.min(50, Math.round(data.experience)))
          : undefined;

      await updateUserProfile.mutateAsync({
        name: data.name?.trim() || undefined,
        github: data.github?.trim() ?? "",
        bio: data.bio?.trim() ?? "",
        location: data.location?.trim() ?? "",
        experience: normalizedExperience,
        techStack: data.techStack?.toString(),
        level: data.level || undefined,
        languages: data.languages?.toString(),
        age: data.age?.trim() ?? "",
        myWebSite: data.myWebSite?.trim() ?? "",
        specialization: data.specialization?.trim() ?? "",
      });

      toast.success("Профиль обновлён");
      setIsEditing(false);
    } catch {
      toast.error("Не удалось сохранить профиль");
    }
  };

  const headerAction = !isEditing ? (
    <PrimaryButton
      type="button"
      variant="gray_800"
      onClick={() => setIsEditing(true)}
      className="!py-1.5 !px-3 text-xs sm:text-sm"
    >
      <FiEdit2 className="w-3.5 h-3.5" />
      Редактировать
    </PrimaryButton>
  ) : null;

  return (
    <ProfileSection
      title="Основная информация"
      subtitle="Публичные сведения, которые видят команды и участники"
      icon={FiUser}
      headerAction={headerAction}
    >
      {!isEditing ? (
        <ProfileAboutView user={user} />
      ) : (
        <form onSubmit={handleSubmit(onSave)} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <PrimaryInput
              label="Имя и фамилия"
              placeholder="Иван Иванов"
              error={errors.name?.message}
              {...register("name")}
            />

            <PrimaryInput
              label="Специализация"
              placeholder="Frontend / Fullstack"
              error={errors.specialization?.message}
              {...register("specialization")}
            />

            <div>
              <label
                htmlFor="profile-level"
                className="block text-sm font-medium text-gray-300 pl-1 mb-2"
              >
                Уровень
              </label>
              <select
                id="profile-level"
                {...register("level")}
                className="w-full px-3 py-2.5 bg-[#1b2232] border border-gray-700 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              >
                {LEVEL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <PrimaryInput
              type="number"
              min={0}
              max={50}
              label="Опыт работы (лет)"
              placeholder="3"
              error={errors.experience?.message}
              {...register("experience", { valueAsNumber: true })}
            />

            <PrimaryInput
              label="Местоположение"
              placeholder="Москва, Россия"
              error={errors.location?.message}
              {...register("location")}
            />

            <PrimaryInput
              label="Возраст"
              placeholder="25"
              error={errors.age?.message}
              {...register("age")}
            />

            <PrimaryInput
              label="GitHub"
              placeholder="https://github.com/username"
              error={errors.github?.message}
              {...register("github")}
            />

            <PrimaryInput
              label="Ваш веб-сайт"
              placeholder="https://example.dev"
              error={errors.myWebSite?.message}
              {...register("myWebSite")}
            />

            <PrimaryInput
              label="Стек технологий"
              placeholder="React, TypeScript, Next.js"
              error={errors.techStack?.message}
              {...register("techStack")}
            />

            <PrimaryInput
              label="Языки"
              placeholder="Русский, Английский"
              error={errors.languages?.message}
              {...register("languages")}
            />

            <div className="md:col-span-2">
              <label
                htmlFor="profile-bio"
                className="block text-sm font-medium text-gray-300 pl-1 mb-2"
              >
                Биография
              </label>
              <textarea
                id="profile-bio"
                rows={3}
                placeholder="Расскажите о себе, своих целях и опыте..."
                {...register("bio")}
                className="w-full px-3 py-2.5 bg-[#1b2232] border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-y"
              />
              {errors.bio && (
                <p className="text-red-400 text-xs mt-1">
                  {errors.bio.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2 border-t border-gray-800/80">
            <PrimaryButton
              type="button"
              variant="gray_800"
              onClick={handleCancel}
              disabled={updateUserProfile.isPending}
              className="w-full sm:w-auto"
            >
              <FiX className="w-4 h-4" />
              Отменить
            </PrimaryButton>
            <PrimaryButton
              type="submit"
              variant="primary"
              disabled={updateUserProfile.isPending}
              loading={updateUserProfile.isPending}
              className="w-full sm:w-auto"
            >
              <FiCheck className="w-4 h-4" />
              Сохранить
            </PrimaryButton>
          </div>
        </form>
      )}
    </ProfileSection>
  );
};