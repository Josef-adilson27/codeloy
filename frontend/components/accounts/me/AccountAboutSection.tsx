"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FiCheck, FiEdit2, FiUser, FiX } from "react-icons/fi";
import { toast } from "sonner";
import { useUpdateUserProfile } from "@/api/user/user.hooks";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import {
  ProfileFormValues,
  profileUpdateSchema,
} from "@/schemas/upadateUser.shema";
import { ProfileSection } from "../shared/layout/ProfileSection";
import { ProfileAboutView } from "../shared/sections/ProfileAboutView";
import { formatListDisplay } from "../shared/utils";
import { PrimaryTextarea } from "@/components/ui/inputs/PrimaryTextarea";
import ComboBox from "@/components/ui/selects/ComboBox";
import { SPECIALIZATION_PRESETS } from "@/constants/areas";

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
    watch,
    setValue,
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

  const specializationValue = watch("specialization") ?? "";
  const selectedSpecializations = specializationValue
    .split(/[,/]/)
    .map((part) => part.trim())
    .filter(Boolean);

  const handleToggleSpecialization = (direction: string) => {
    const lower = direction.toLowerCase();
    const exists = selectedSpecializations.some(
      (item) => item.toLowerCase() === lower,
    );
    const nextList = exists
      ? selectedSpecializations.filter((item) => item.toLowerCase() !== lower)
      : [...selectedSpecializations, direction];

    setValue("specialization", nextList.join(" / "), {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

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

            <div className="space-y-2">
              <PrimaryInput
                label="Специализация"
                placeholder="Frontend / Fullstack"
                error={errors.specialization?.message}
                {...register("specialization")}
              />
              <div className="flex flex-wrap gap-1.5">
                {SPECIALIZATION_PRESETS.map((direction) => {
                  const isActive = selectedSpecializations.some(
                    (item) => item.toLowerCase() === direction.toLowerCase(),
                  );
                  return (
                    <button
                      key={direction}
                      type="button"
                      onClick={() => handleToggleSpecialization(direction)}
                      className={`px-2 py-0.5 text-[11px] rounded-md border transition-colors cursor-pointer ${
                        isActive
                          ? "bg-blue-500/20 text-blue-300 border-blue-500/40"
                          : "bg-white/[0.03] text-gray-400 border-white/[0.08] hover:text-white hover:border-white/[0.18]"
                      }`}
                    >
                      {isActive ? `✓ ${direction}` : `+ ${direction}`}
                    </button>
                  );
                })}
              </div>
            </div>

            <ComboBox
              label="Уровень"
              fieldName="level"
              value={watch()}
              data={LEVEL_OPTIONS}
              onChange={(partial) => {
                setValue("level", partial.level as ProfileFormValues["level"], {
                  shouldValidate: true,
                  shouldDirty: true,
                });
              }}
            />
     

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
              <PrimaryTextarea
                label="Биография"
                placeholder="Расскажите о себе, своих целях и опыте..."
                {...register("bio")}
              />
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
