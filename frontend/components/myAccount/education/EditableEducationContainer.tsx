"use client";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

import { EditableSection } from "@/components/common/form/EditableSection";
import { PrimaryInput } from "@/components/ui/PrimaryInput";
import {
  EducationFormValues,
  educationSchema,
} from "@/schemas/education.schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useUpdateUserProfile } from "@/api/user/user.hooks";
import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";
import { FiUser } from "react-icons/fi";
import { useState } from "react";


export const EditableEducationContainer = () => {
  const { user } = useCurrentProfileUser();

  const education = user.education || {};
  // const courses = user.courses[0];


  const updateUserProfile = useUpdateUserProfile();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
    setError,
  } = useForm({
    resolver: zodResolver(educationSchema),
    mode: "onChange",
    defaultValues: education,
  });

  const [isProfileEditState, setProfileEditState] = useState(false);

    const toggleProfileEdit = () => {
    setProfileEditState((prev) => !prev);
  };

  const isCurrent = watch("isCurrent");
  const onSave = async (data: EducationFormValues) => {
    updateUserProfile.mutateAsync({
      education: data,
    });
    reset();
   toggleProfileEdit()
  };

  const handleCancel = () => {
    reset();
 toggleProfileEdit()
  };

  return (
    <EditableSection title="Образование" icon={FiUser}>
      <form onSubmit={handleSubmit(onSave)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mx-auto">
          {/* Название вуза */}
          <PrimaryInput
            label="Название вуза"
            placeholder="МГУ им. Ломоносова"
            edit={!isProfileEditState}
            error={errors.institution?.message}
            {...register("institution")}
          />

          {/* Специализация */}
          <PrimaryInput
            label="Специализация"
            placeholder="Программная инженерия"
            edit={!isProfileEditState}
            error={errors.specialization?.message}
            {...register("specialization")}
          />

          {/* Степень */}
          <PrimaryInput
            label="Степень"
            placeholder="Бакалавр / Магистр"
            edit={!isProfileEditState}
            error={errors.degree?.message}
            {...register("degree")}
          />

          {/* Направление */}
          <PrimaryInput
            label="Направление"
            placeholder="Прикладная математика"
            edit={!isProfileEditState}
            error={errors.fieldOfStudy?.message}
            {...register("fieldOfStudy")}
          />

          {/* Дата начала */}
          <PrimaryInput
            label="Дата начала"
            type="date"
            edit={!isProfileEditState}
            error={errors.startDate?.message}
            {...register("startDate")}
          />

          {/* Дата окончания */}
          <PrimaryInput
            label="Дата окончания"
            type="date"
            edit={!isProfileEditState}
            disabled={isCurrent}
            error={errors.endDate?.message}
            {...register("endDate")}
          />

          {/* Средний балл */}
          <PrimaryInput
            label="Средний балл"
            placeholder="4.8"
            edit={!isProfileEditState}
            error={errors.grade?.message}
            {...register("grade")}
          />

          {/* Описание */}
          <div className="col-span-full">
            <PrimaryInput
              label="Описание"
              placeholder="Ключевые достижения..."
              edit={!isProfileEditState}
              error={errors.description?.message}
              {...register("description")}
            />
          </div>
        </div>

        {/* Кнопки действий */}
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
              onClick={ toggleProfileEdit}
              type="button"
              variant="primary"
            >
              Редактировать образование
            </PrimaryButton>
          </div>
        )}
      </form>
    </EditableSection>
  );
};
