import { SelectHTMLAttributes } from "react";
interface Option {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: Option[];
  edit?: boolean;
}

export const PrimarySelectInput: React.FC<SelectProps> = ({
  options,
  className = "",
  edit = false,
  label,
  ...props
}) => {
  return (
    <div className="">
      <label className=""></label>
      <select
        disabled={edit}
        {...props}
        className={`
           select-input-primary
          `}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} className="">
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
