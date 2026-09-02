"use client";
type OnChangeHandler<T> = (value: Partial<T>) => void;

export function SelectInput<T extends Record<string, unknown>>({
  data,
  value,
  onChange,
  fieldName,
}: {
  data: {
    id: string;
    label: string;
  }[];
  value?: T;
  onChange: OnChangeHandler<T>;
  fieldName: keyof T;
}) {

  return (
    <div className="flex items-center gap-2 text-sm">
      <div className="relative">
        <select
          title="todo"
          value={String(value?.[fieldName] || "")}
          onChange={(e) =>
            onChange({ [fieldName]: e.target.value } as Partial<T>)
          }
          className={`
                appearance-none cursor-pointer
                px-3 py-1.5 pr-8 rounded-lg
                border border-gray-700
                focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500/20
                transition-all duration-200
                text-sm font-medium
                disabled:opacity-50 disabled:cursor-not-allowed
               
                hover:bg-primary-card-hover
              `}
        >
          {data.map((state) => (
            <option
              key={state.id}
              value={state.id}
              className="bg-gray-900 text-gray-200"
            >
              {state.label}
            </option>
          ))}
        </select>

        {/* Кастомная стрелка */}
        <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg
            className="w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
