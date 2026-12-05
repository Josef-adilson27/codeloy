"use client";

import { useEffect, useState } from "react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { ProfileSectionWrapper_shared } from "@/components/accounts/shared/ProfileSectionWrapper_shared";
import { PrimaryInput } from "@/components/ui/PrimaryInput";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ProfileFormValues,
  profileUpdateSchema,
} from "@/schemas/upadateUser.shema";
import { useUpdateUserProfile } from "@/api/user/user.hooks";
import {
  FiCheck,
  FiEdit2,
  FiExternalLink,
  FiGithub,
  FiUser,
  FiX,
} from "react-icons/fi";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { toast } from "sonner";

const LEVEL_OPTIONS: { value: string; label: string }[] = [
  { value: "JUNIOR", label: "Junior" },
  { value: "MIDDLE", label: "Middle" },
  { value: "SENIOR", label: "Senior" },
  { value: "LEAD", label: "Lead" },
];

const splitList = (value?: string | null): string[] =>
  (value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const formatListDisplay = (value?: string | string[] | null): string => {
  if (Array.isArray(value)) return value.filter(Boolean).join(", ");
  if (typeof value === "string") return value;
  return "";
};

const toNumericExperience = (value?: string | number | null): number => {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const toDefaults = (user: ReturnType<typeof useAppUserData>["user"]): ProfileFormValues => ({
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

export const AccountAboutContainer = () => {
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

  const languagesDisplay = formatListDisplay(user.languages);
  const techStackDisplay = formatListDisplay(user.techStack);

  return (
    <ProfileSectionWrapper_shared
      title="Основная информация"
      subtitle="Публичные сведения, которые видят команды и участники"
      icon={FiUser}
      headerAction={headerAction}
    >
      {!isEditing ? (
        <div className="space-y-5">
          {user.bio?.trim() && (
            <div className="p-3.5 rounded-lg bg-gray-900/50 border border-gray-800/80">
              <p className="text-xs font-medium text-gray-500 mb-1">О себе</p>
              <p className="text-sm text-gray-200 whitespace-pre-line leading-relaxed">
                {user.bio}
              </p>
            </div>
          )}

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
            <div>
              <dt className="text-xs text-gray-500">Имя и фамилия</dt>
              <dd className="text-sm text-white font-medium mt-0.5 break-words">
                {user.name || "—"}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Специализация</dt>
              <dd className="text-sm text-white font-medium mt-0.5 break-words">
                {user.specialization || "—"}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Уровень</dt>
              <dd className="text-sm text-white font-medium mt-0.5">
                {user.level || "—"}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Опыт работы</dt>
              <dd className="text-sm text-white font-medium mt-0.5 tabular-nums">
                {user.experience !== undefined && user.experience !== null && user.experience !== ""
                  ? `${user.experience} лет`
                  : "—"}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Местоположение</dt>
              <dd className="text-sm text-white font-medium mt-0.5 break-words">
                {user.location || "—"}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Возраст</dt>
              <dd className="text-sm text-white font-medium mt-0.5 tabular-nums">
                {user.age || "—"}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">GitHub</dt>
              <dd className="text-sm mt-0.5 break-all">
                {user.github ? (
                  <a
                    href={user.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <FiGithub className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate max-w-[240px]">{user.github}</span>
                  </a>
                ) : (
                  <span className="text-gray-500">—</span>
                )}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Веб-сайт</dt>
              <dd className="text-sm mt-0.5 break-all">
                {user.myWebSite ? (
                  <a
                    href={user.myWebSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <FiExternalLink className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate max-w-[240px]">
                      {user.myWebSite}
                    </span>
                  </a>
                ) : (
                  <span className="text-gray-500">—</span>
                )}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Языки</dt>
              <dd className="text-sm text-white font-medium mt-0.5">
                {languagesDisplay || "—"}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Стек</dt>
              <dd className="text-sm text-white font-medium mt-0.5">
                {techStackDisplay || "—"}
              </dd>
            </div>
          </dl>
        </div>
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
    </ProfileSectionWrapper_shared>
  );
};

