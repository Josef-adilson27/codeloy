import React, { SelectHTMLAttributes } from "react";

// Описываем структуру одной опции
interface Option {
  value: string;
  label: string;
}

// Расширяем стандартные пропсы HTML-селекта
interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: Option[];
    edit?:boolean
}

export const PrimarySelectInput: React.FC<SelectProps> = ({
  options,
  className = "",
    edit=false,
  label,
  ...props
}) => {
  return (
    <div className="flex flex-col w-full gap-2 justify-between">
      <label className="block text-sm font-medium text-gray-300">
     
      </label>
      <select
      disabled={edit}
        {...props}
        className={`
        input-primary
          `}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="bg-gray-800 text-white"
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
