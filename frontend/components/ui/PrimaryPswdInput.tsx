// components/ui/PasswordInput.tsx
import { InputHTMLAttributes, useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";


interface PasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  edit?: boolean;
}

export const PrimaryPswdInput = ({
  label,
  error,
  disabled,
  ...props
}: PasswordInputProps) => {

  const [showPassword, setShowPassword] = useState(false);
  const handleMouseDown = () => setShowPassword(true);
  const handleMouseUp = () => setShowPassword(false);
  const handleMouseLeave = () => setShowPassword(false);
  
  return (
    <div className="flex flex-col w-full gap-2">
      {label && (
        <label className="block text-sm font-medium text-gray-300 pl-1">
          {label}
          <span className="text-red-400 ml-0.5">*</span>
        </label>
      )}

      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          disabled={disabled}
          className={`
            h-[40px] w-full px-4 pr-10 rounded-xl 
            bg-gray-800/50 text-white
            border ${error ? "border-red-500" : "border-gray-700"}
            focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20
            transition-all placeholder:text-gray-500
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
          {...props}
        />

        <button
          type="button"
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleMouseDown}
          onTouchEnd={handleMouseUp}
          disabled={disabled}
          className="absolute right-3 top-1/2 -translate-y-1/2 
            text-gray-400 hover:text-gray-200 
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-colors duration-200
            focus:outline-none focus:ring-2 focus:ring-blue-500/50 rounded-lg p-0.5"
          aria-label="Показать/скрыть пароль"
        >
          {showPassword ? (
            <FiEyeOff className="w-4 h-4" />
          ) : (
            <FiEye className="w-4 h-4" />
          )}
        </button>
      </div>

      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
};
