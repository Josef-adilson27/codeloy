import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  edit?:boolean
  showErrorText?: boolean
}

export const PrimaryInput = ({
  error,
  label,
  edit=false,
  showErrorText = true,
  ...props
}: InputProps) => {
  return (
    <div className="flex flex-col w-full gap-2 justify-between">
      <label className="block text-sm font-medium text-gray-300 pl-1">
        {label}
     
      </label>
      <div className="relative">
        <input
         disabled={edit}
          className={`
            h-[40px]
            w-full px-4  rounded-xl bg-gray-800/50 text-white
            border ${error ? "border-red-500" : "border-gray-700"}
            focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20
            transition-all placeholder:text-gray-500
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
     
          {...props}
        />
      </div>

      {(showErrorText && error)&&  <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
};
