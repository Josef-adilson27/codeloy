type TechStackProps = {
  items: string[];
  title?: string;
};

export const TechStack = ({ items, title = 'Стек технологий' }: TechStackProps) => {
  return (
    <div>
      <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-2">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="px-3 py-1 bg-gray-800/50 border border-gray-700/30 rounded-lg text-sm text-gray-300"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};
