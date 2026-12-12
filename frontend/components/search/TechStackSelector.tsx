import { memo, useCallback, useEffect, useMemo, useRef } from 'react';

interface TechStackSelectorProps {
  techs: string[];
  selectedTech: string[] | undefined;
  onChange: (tech: string[] | undefined) => void;
}

const TechButton = memo(({
  tech,
  selected,
  onToggle,
}: {
  tech: string;
  selected: boolean;
  onToggle: (tech: string) => void;
}) => {
  return (
    <button
      type="button"
      onClick={() => onToggle(tech)}
      className={`px-2.5 py-1 text-xs rounded-full transition ${
        selected
          ? "bg-blue-600 text-white"
          : "bg-gray-800/50 text-gray-400 hover:bg-gray-700/50"
      }`}
    >
      {tech}
    </button>
  );
});

TechButton.displayName = 'TechButton';

export const TechStackSelector = memo(({
  techs,
  selectedTech,
  onChange,
}: TechStackSelectorProps) => {
  const selectedRef = useRef(selectedTech);

  useEffect(() => {
    selectedRef.current = selectedTech;
  }, [selectedTech]);

  const selectedSet = useMemo(
    () => new Set(selectedTech),
    [selectedTech],
  );

  const handleToggle = useCallback((tech: string) => {
    const current = selectedRef.current ?? [];
    const exists = current.includes(tech);

    const newTech = exists
      ? current.filter((t) => t !== tech)
      : [...current, tech];

    onChange(newTech.length > 0 ? newTech : undefined);
  }, [onChange]);

  return (
    <div className="flex flex-wrap gap-2">
      {techs.map((tech) => (
        <TechButton
          key={tech}
          tech={tech}
          selected={selectedSet.has(tech)}
          onToggle={handleToggle}
        />
      ))}
    </div>
  );
});

TechStackSelector.displayName = 'TechStackSelector';