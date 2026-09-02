type SkillsProps = {
  items: string[];
};

export const Skills = ({ items }: SkillsProps) => {
  return (
    <div>
      <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-2">
        Ключевые навыки
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-lg text-sm text-blue-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};