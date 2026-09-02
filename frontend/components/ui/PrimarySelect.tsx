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
            h-[40px]
            w-full px-4  rounded-xl bg-gray-800/50 text-white
            border  border-gray-700
            focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20
            transition-all placeholder:text-gray-500
            disabled:opacity-50 disabled:cursor-not-allowed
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
