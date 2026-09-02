import { memo, useCallback } from 'react';

interface TechStackSelectorProps {
  techs: string[];
  selectedTech: string[] | undefined;
  onChange: (tech: string[] | undefined) => void;
}

const TechButton = memo(({ 
  tech, 
  selected, 
  onToggle 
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
  onChange 
}: TechStackSelectorProps) => {
  
  const handleToggle = useCallback((tech: string) => {
    const selected = selectedTech?.includes(tech) ?? false;
    
    const newTech = selected
      ? (selectedTech ?? []).filter((t) => t !== tech)
      : [...(selectedTech ?? []), tech];
    
    onChange(newTech.length > 0 ? newTech : undefined);
  }, [selectedTech, onChange]);

  return (
    <div className="flex flex-wrap gap-2">
      {techs.map((tech) => (
        <TechButton
          key={tech}
          tech={tech}
          selected={selectedTech?.includes(tech) ?? false}
          onToggle={handleToggle}
        />
      ))}
    </div>
  );
});

TechStackSelector.displayName = 'TechStackSelector';