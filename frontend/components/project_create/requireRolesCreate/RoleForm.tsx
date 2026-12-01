"use client";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { FiPlus, FiSave, FiX } from "react-icons/fi";
import { UserLevel } from "@/api/auth/types";
import { UserPosition } from "@/api/project/types";
import { CountStepper } from "./inputs/CountStepper";
import { LevelSelect } from "./inputs/LevelSelect";
import { PositionSelect } from "./inputs/PositionSelect";
import { RequirementsInput } from "./inputs/RequirementsInput";
import { TechSelect } from "./inputs/TechSelect";

export type FormDataState = {
  position: UserPosition;
  level: UserLevel;
  techStack: string[];
  count: number;
  filledCount: number;
  requirements: string;
};

interface RoleFormProps {
  defaultValues: FormDataState;
  isEditing: boolean;
  onSave: (data: FormDataState) => void;
  onCancel: () => void;
}

export const RoleForm = ({
  defaultValues,
  isEditing,
  onSave,
  onCancel,
}: RoleFormProps) => {
  const { control, handleSubmit } = useForm<FormDataState>({
    defaultValues,
  });
  const [validationError, setValidationError] = useState<{
    position?: string;
    techStack?: string;
  }>({});

  const minCount = Math.max(1, defaultValues.filledCount || 1);

  const onSubmit = (data: FormDataState) => {
    const nextErrors: { position?: string; techStack?: string } = {};

    if (!data.position) {
      nextErrors.position = "Выберите название роли";
    }
    if (data.techStack.length === 0) {
      nextErrors.techStack = "Выберите хотя бы одну технологию";
    }

    if (nextErrors.position || nextErrors.techStack) {
      setValidationError(nextErrors);
      return;
    }

    setValidationError({});
    onSave(data);
  };

  return (
    <div className="rounded-xl bg-gray-900/40 border border-white/[0.08] p-4 sm:p-5 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        <div>
          <label className="text-xs font-medium text-gray-300 block mb-1.5">
            Позиция <span className="text-red-400">*</span>
          </label>
          <Controller
            name="position"
            control={control}
            render={({ field }) => (
              <PositionSelect
                selected={field.value}
                hasError={!!validationError.position}
                onChange={(val) => {
                  field.onChange(val);
                  if (validationError.position) {
                    setValidationError((prev) => ({
                      ...prev,
                      position: undefined,
                    }));
                  }
                }}
              />
            )}
          />
          {validationError.position && (
            <p className="text-xs text-red-400 mt-1">
              {validationError.position}
            </p>
          )}
        </div>

        <div>
          <label className="text-xs font-medium text-gray-300 block mb-1.5">
            Технологии для роли <span className="text-red-400">*</span>
          </label>
          <Controller
            name="techStack"
            control={control}
            render={({ field }) => (
              <TechSelect
                selected={field.value}
                hasError={!!validationError.techStack}
                onChange={(val) => {
                  field.onChange(val);
                  if (val.length > 0 && validationError.techStack) {
                    setValidationError((prev) => ({
                      ...prev,
                      techStack: undefined,
                    }));
                  }
                }}
              />
            )}
          />
          {validationError.techStack && (
            <p className="text-xs text-red-400 mt-1">
              {validationError.techStack}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4 items-end">
        <div>
          <label className="text-xs font-medium text-gray-300 block mb-1.5">
            Уровень <span className="text-red-400">*</span>
          </label>
          <Controller
            name="level"
            control={control}
            render={({ field }) => (
              <LevelSelect selected={field.value} onChange={field.onChange} />
            )}
          />
        </div>

        <div>
          <label className="text-xs font-medium text-gray-300 block mb-1.5">
            Количество мест <span className="text-red-400">*</span>
          </label>
          <Controller
            name="count"
            control={control}
            render={({ field }) => (
              <CountStepper
                value={field.value}
                min={minCount}
                onChange={field.onChange}
              />
            )}
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-medium text-gray-300 block mb-1.5">
          Требования к кандидатам (необязательно)
        </label>
        <Controller
          name="requirements"
          control={control}
          render={({ field }) => (
            <RequirementsInput value={field.value} onChange={field.onChange} />
          )}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={handleSubmit(onSubmit)}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isEditing ? (
            <>
              <FiSave className="w-4 h-4" />
              Обновить роль
            </>
          ) : (
            <>
              <FiPlus className="w-4 h-4" />
              Добавить роль в проект
            </>
          )}
        </button>

        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-200 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FiX className="w-4 h-4" />
            Отменить редактирование
          </button>
        )}
      </div>
    </div>
  );
};