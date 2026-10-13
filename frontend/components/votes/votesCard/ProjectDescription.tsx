export const ProjectDescription = ({
  description,
  isExpanded,
  setIsExpanded,
}: any) => (
  <div className="mt-3">
    <p
      className={`text-gray-400 text-sm leading-relaxed ${isExpanded ? "" : "line-clamp-2"}`}
    >
      {description}
    </p>
    <button
      onClick={() => setIsExpanded(!isExpanded)}
      className="text-xs text-blue-400 hover:text-blue-300 transition mt-1"
    >
      {isExpanded ? "Скрыть" : "Читать далее"}
    </button>
  </div>
);
