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

import { USER_SPECIALTY_OPTIONS } from "@/constants/areas";
import { TECHNOLOGIES_WITH_ICONS } from "@/constants/technologies";
import { TechIcon } from "@/components/ui/techStackLists/TechIcon";
import MultiComboBox from "@/components/ui/selects/MultiComboBox";
import PrimaryComboBox, { Option } from "@/components/ui/selects/PrimaryComboBox";

const LEVEL_OPTIONS: { value: string; label: string }[] = [
  { value: "JUNIOR", label: "Junior" },
  { value: "MIDDLE", label: "Middle" },
  { value: "SENIOR", label: "Senior" },
  { value: "LEAD", label: "Lead" },
];

const TECH_STACK_OPTIONS: Option[] = TECHNOLOGIES_WITH_ICONS.map((item) => ({
  value: item.name,
  label: item.name,
  icon: <TechIcon tech={item} size={16} />,
}));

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
        techStack: data.techStack?.toString() ?? "",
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
              <MultiComboBox
                label="Специализация"
                fieldName="specialization"
                value={watch()}
                data={USER_SPECIALTY_OPTIONS}
                separator=", "
                placeholder="Frontend / Fullstack"
                error={errors.specialization?.message}
                onChange={(partial) => {
                  setValue(
                    "specialization",
                    partial.specialization as ProfileFormValues["specialization"],
                    {
                      shouldValidate: true,
                      shouldDirty: true,
                    },
                  );
                }}
              />
            </div>

            <PrimaryComboBox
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

            <div className="space-y-2">
              <MultiComboBox
                label="Стек технологий"
                fieldName="techStack"
                value={watch()}
                data={TECH_STACK_OPTIONS}
                separator=", "
                placeholder="React, TypeScript, Next.js"
                error={errors.techStack?.message}
                onChange={(partial) => {
                  setValue(
                    "techStack",
                    partial.techStack as ProfileFormValues["techStack"],
                    {
                      shouldValidate: true,
                      shouldDirty: true,
                    },
                  );
                }}
              />
            </div>

            <PrimaryInput
              label="Языки"
              placeholder="Русский, Английский"
              error={errors.languages?.message}
              {...register("languages")}
            />

            <div className="md:col-span-2">
              <PrimaryTextarea
                label="О себе"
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
