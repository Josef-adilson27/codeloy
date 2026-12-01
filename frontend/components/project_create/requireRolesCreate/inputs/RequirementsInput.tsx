interface RequirementsInputProps {
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
}

export const RequirementsInput = ({
  value,
  onChange,
  maxLength = 500,
}: RequirementsInputProps) => {
  return (
    <div className="space-y-1">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Опишите задачи, ожидания по опыту или особенности работы..."
        rows={3}
        maxLength={maxLength}
        className="w-full px-3 py-2.5 input-primary text-sm min-h-[88px] max-h-48 resize-y"
      />
      <div className="flex justify-end text-[11px] text-gray-500 tabular-nums">
        {value.length} / {maxLength}
      </div>
    </div>
  );
};