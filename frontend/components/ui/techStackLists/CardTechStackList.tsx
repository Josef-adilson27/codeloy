// components/tech/TechStackList.tsx
'use client';

import { TechIcon } from './TechIcon';
import { getTechIcons } from './utils';

interface TechStackListProps {
  techStack: string[];
  maxVisible?: number;
  size?: number;
  className?: string;
}

 const CardTechStackList = ({
  techStack,
  maxVisible = 5,
  size = 20,
  className = '',
}: TechStackListProps) => {
  if (techStack.length === 0) {
    return (
      <span className="text-xs text-gray-500">Технологии не указаны</span>
    );
  }

  const icons = getTechIcons(techStack);
  const visibleIcons = icons.slice(0, maxVisible);
  const hiddenCount = icons.length - maxVisible;
console.log(visibleIcons);
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {visibleIcons.map((tech) => (
        <TechIcon key={tech.name} tech={tech} size={size} />
      ))}
      {hiddenCount > 0 && (
        <span className="text-xs text-gray-500">+{hiddenCount}</span>
      )}
    </div>
  );
};


export default CardTechStackList;
