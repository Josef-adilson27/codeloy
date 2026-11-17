import { useForm, Controller } from "react-hook-form";
import { FiX, FiPlus, FiSave } from "react-icons/fi";
import { TechSelect } from "./inputs/TechSelect";

import { LevelSelect } from "./inputs/LevelSelect";
import { UserPosition } from "@/api/project/types";
import { UserLevel } from "@/api/auth/types";
import { CountStepper } from "./inputs/CountStepper";
import { RequirementsInput } from "./inputs/RequirementsInput";
import { PositionSelect } from "./inputs/PositionSelect";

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

  const onSubmit = (data: FormDataState) => {
    if (!data.position) {
      alert("Введите название роли");
      return;
    }

    if (data.techStack.length === 0) {
      alert("Выберите хотя бы одну технологию");
      return;
    }

    onSave(data);
  };

  return (
    <div className="rounded-xl space-y-4">
      {/* Уровень */}
      <div>
        <label className="text-sm text-gray-400 block mb-1.5">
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

<div className="flex justify-between gap-3">

      {/* Название роли */}
      <div className="w-full">
        <label className="text-sm text-gray-400 block mb-1.5">
          Название роли <span className="text-red-400">*</span>
        </label>
        <Controller
          name="position"
          control={control}
          render={({ field }) => (
            <PositionSelect selected={field.value} onChange={field.onChange} />
          )}
        />
      </div>

      {/* Технологии */}
      <div className="w-full">
        <label className="text-sm text-gray-400 block mb-1.5">
          Технологии <span className="text-red-400">*</span>
        </label>
        <Controller
          name="techStack"
          control={control}
          render={({ field }) => (
            <TechSelect selected={field.value} onChange={field.onChange} />
          )}
        />
      </div>
</div>

      {/* Количество */}
      <div>
        <label className="text-sm text-gray-400 block mb-1.5">
          Количество разработчиков <span className="text-red-400">*</span>
        </label>
        <Controller
          name="count"
          control={control}
          render={({ field }) => (
            <CountStepper value={field.value} onChange={field.onChange} />
          )}
        />
      </div>

      {/* Требования */}
      <div>
        <label className="text-sm text-gray-400 block mb-1.5">
          Требования к кандидатам
        </label>
        <Controller
          name="requirements"
          control={control}
          render={({ field }) => (
            <RequirementsInput value={field.value} onChange={field.onChange} />
          )}
        />
      </div>

      {/* Кнопки — обе type="button", сабмит вызывается вручную */}
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={handleSubmit(onSubmit)}
          className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition flex items-center justify-center gap-2 font-medium"
        >
          <FiSave className="w-4 h-4" />
          {isEditing ? "Обновить" : "Сохранить"}
        </button>

        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition flex items-center justify-center gap-2"
          >
            <FiX className="w-4 h-4" />
            Отмена
          </button>
        )}
      </div>
    </div>
  );
};
