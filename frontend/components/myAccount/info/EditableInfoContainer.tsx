"use client";
import { useEffect, useState } from "react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

import { EditableSection } from "@/components/common/form/EditableSection";

import { PrimaryInput } from "@/components/ui/PrimaryInput";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {} from "@/schemas/login.schema";
import {
  ProfileFormValues,
  profileUpdateSchema,
} from "@/schemas/upadateUser.shema";
import { useUpdateUserProfile } from "@/api/user/user.hooks";
import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";
import { FiUser } from "react-icons/fi";
import { PrimarySelectInput } from "@/components/ui/PrimarySelect";

const levelOptions = [
  { value: "JUNIOR", label: "Junior " },
  { value: "MIDDLE", label: "Middle " },
  { value: "SENIOR", label: "Senior " },
];

export const EditableInfoContainer = () => {
  const { user } = useCurrentProfileUser();

  const [isProfileEditState, setProfileEditState] = useState(false);

  const toggleProfileEdit = () => {
    setProfileEditState((prev) => !prev);
  };

  const updateUserProfile = useUpdateUserProfile();

  // Инициализация формы
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors, isLoading },
    reset,
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileUpdateSchema),
    mode: "onChange",
  });

  useEffect(() => {
    reset({
      name: user.name,
      github: user.github,
      avatar: user.avatar,
      bio: user.bio,
      location: user.location,
      experience: +user.experience,
      techStack: user.techStack.toString(),
      level: user.level,
      languages: user.languages.toString(),
      age: user.age,
      myWebSite: user.myWebSite,
      specialization: user.specialization,
    });
  }, [user, reset]);

  const handleCancel = () => {
    reset();
    toggleProfileEdit();
  };

  const onSave = async (data: ProfileFormValues) => {
    updateUserProfile.mutateAsync(data);
    reset();
    toggleProfileEdit();
  };

  return (
    <form onSubmit={handleSubmit(onSave)}>
      <EditableSection title="Основная информация" icon={FiUser}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mx-auto">
          <PrimaryInput
            label="Имя и фамилия"
            placeholder="Иван Иванов"
            edit={!isProfileEditState}
            error={errors.name?.message}
            {...register("name")}
          />

          <PrimaryInput
            label="GitHub"
            placeholder="https://github.com/username"
            edit={!isProfileEditState}
            error={errors.github?.message}
            {...register("github")}
          />

          <PrimaryInput
            label="возраст"
            placeholder="Укажите возраст"
            edit={!isProfileEditState}
            error={errors.age?.message}
            {...register("age")}
          />
          <PrimaryInput
            label="Специализация"
            placeholder="напр. фронтенд, тестирование"
            edit={!isProfileEditState}
            error={errors.specialization?.message}
            {...register("specialization")}
          />
          <PrimaryInput
            label="Языки"
            placeholder=" Укажите языки через запятую"
            edit={!isProfileEditState}
            error={errors.languages?.message}
            {...register("languages")}
          />
          <PrimaryInput
            label="Ваш веб сайт"
            placeholder=" Укажите url вашего вебсайта если есть"
            edit={!isProfileEditState}
            error={errors.myWebSite?.message}
            {...register("myWebSite")}
          />
          <PrimaryInput
            label="Стек"
            placeholder="React, TypeScript, Next.js"
            edit={!isProfileEditState}
            error={errors.techStack?.message}
            {...register("techStack")}
          />

          <PrimaryInput
            label="Местоположение"
            placeholder="Москва, Россия"
            edit={!isProfileEditState}
            {...register("location")}
            error={errors.location?.message}
          />

          <PrimaryInput
            type="number"
            label="Опыт работы (лет)"
            placeholder="3"
            edit={!isProfileEditState}
            error={errors.experience?.message}
          />

          <div className="md:col-span-2">
            <PrimaryInput
              label="Биография"
              placeholder="Расскажите о себе..."
              edit={!isProfileEditState}
              {...register("bio")}
              error={errors.bio?.message}
            />
          </div>
        </div>

        {isProfileEditState && (
          <div className="flex mt-5 gap-3">
            <PrimaryButton
              type="button"
              variant="gray_800"
              onClick={handleCancel}
            >
              Отменить
            </PrimaryButton>
            <PrimaryButton
              type="submit"
              variant="primary"
              disabled={updateUserProfile.isPending}
              loading={updateUserProfile.isPending}
            >
              Сохранить
            </PrimaryButton>
          </div>
        )}

        {!isProfileEditState && (
          <div className="flex mt-5">
            <PrimaryButton
              onClick={toggleProfileEdit}
              type="button"
              variant="primary"
            >
              Редактировать профиль
            </PrimaryButton>
          </div>
        )}
      </EditableSection>
    </form>
  );
};
