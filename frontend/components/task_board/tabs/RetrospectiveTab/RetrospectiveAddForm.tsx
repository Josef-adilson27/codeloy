import { FiPlus } from "react-icons/fi";

interface RetrospectiveAddFormProps {
  value: string;
  placeholder: string;
  isLoading: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export const RetrospectiveAddForm = ({
  value,
  placeholder,
  isLoading,
  onChange,
  onSubmit,
}: RetrospectiveAddFormProps) => {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="p-3 border-t border-gray-800/70 bg-black/20 space-y-2"
    >
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            onSubmit();
          }
        }}
        placeholder={placeholder}
        rows={2}
        maxLength={600}
        className="w-full rounded-lg border border-gray-700/80 bg-gray-900/70 px-2.5 py-2 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500/70 resize-none"
      />

      <button
        type="submit"
        disabled={value.trim().length < 2 || isLoading}
        className="w-full h-8 rounded-lg border text-xs font-medium inline-flex items-center justify-center gap-1.5 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <FiPlus className="w-3.5 h-3.5" />
        Добавить пункт
      </button>
    </form>
  );
};
