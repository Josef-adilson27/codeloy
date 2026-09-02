function EmptyState({ icon, title, description, onClear }: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  onClear: () => void;
}) {
  return (
    <div className="primaryCard  p-12 text-center">
      <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-800 flex items-center justify-center text-gray-600">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-500 mb-4">{description}</p>
      <button
        onClick={onClear}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition"
      >
        Сбросить фильтры
      </button>
    </div>
  );
}


export default EmptyState;
