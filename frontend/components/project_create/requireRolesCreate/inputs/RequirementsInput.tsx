export const RequirementsInput = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) => {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Опишите требования к кандидатам..."
      rows={3}
      className="w-full px-3 py-2 h-50  input-primary"
    />
  );
};