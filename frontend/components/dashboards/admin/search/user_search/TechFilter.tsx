export const TechFilter = ({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (techs: string[]) => void;
}) => {
  const techs = [
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "Django",
    "Java",
    "Go",
    "PHP",
    "Vue.js",
  ];

  const toggleTech = (tech: string) => {
    if (selected.includes(tech)) {
      onChange(selected.filter((t) => t !== tech));
    } else {
      onChange([...selected, tech]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {techs.map((tech) => {
        const isActive = selected.includes(tech);
        return (
          <button
            key={tech}
            onClick={() => toggleTech(tech)}
            className={`px-3 py-1.5 rounded-lg text-sm transition border ${
              isActive
                ? "bg-blue-500/20 border-blue-500/30 text-white"
                : "bg-gray-800/50 border-gray-700 text-gray-400 hover:text-white"
            }`}
          >
            {tech}
          </button>
        );
      })}
    </div>
  );
};
