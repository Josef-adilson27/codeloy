// components/ui/EditableField.tsx
"use client";

import { InputHTMLAttributes, ReactNode } from "react";

import { PrimaryInput } from "../../ui/PrimaryInput";
import { PrimaryTextarea } from "../../ui/PrimaryTextarea";
import { FiAlertCircle } from "react-icons/fi";

interface EditableFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  edit: boolean;
  label: string;
  value: string | number | undefined;
  error?: string 
  required?: boolean;
  type?: "text" | "email" | "url" | "number" | "tel" | "textarea" | "date";
  name: string;
  placeholder?: string;
  rows?: number;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  children?: ReactNode;
}

export const ProfileSectionWrapperField_shared = ({
  edit,
  label,
  error,
  type = "text",
  placeholder,
  children,
  value,
    ...props
}: EditableFieldProps) => {
  return (
    <div className="">
      {edit ? (
        children ? (
          children
        ) : type === "textarea" ? (
          <PrimaryTextarea
            label="Описание"
            name="description"
            rows={5}
            placeholder="Введите описание проекта"
            showCharCount
            maxLength={500}
          />
        ) : (
          <PrimaryInput
            label={label}
            placeholder={placeholder}
            {...props}
          />
        )
      ) : (
        <div className="px-4 py-2.5 bg-gray-800/30 rounded-xl">
          {edit ? (
            <p className="text-white break-words">{value}</p>
          ) : (
            <p className="text-gray-500 italic">Не указано</p>
          )}
        </div>
      )}

      {error && edit && (
        <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
          <FiAlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
    </div>
  );
};