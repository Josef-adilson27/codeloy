import { useState } from "react";
import { FiChevronDown, FiCode, FiSearch } from "react-icons/fi";
const sortOptions = [
  { value: 'votes', label: 'По голосам' },
  { value: 'newest', label: 'Сначала новые' },
  { value: 'oldest', label: 'Сначала старые' },
  { value: 'popular', label: 'По популярности' },
];

const techFilterOptions = [
  'React',
  'Next.js',
  'TypeScript',
  'Python',
  'Node.js',
  'PostgreSQL',
  'MongoDB',
  'Tailwind',
];

export const VotesFilters = ({
  searchQuery,
  setSearchQuery,
  selectedTech,
  setSelectedTech,
  sortBy,
  setSortBy,
}: {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  selectedTech: string | null;
  setSelectedTech: (v: string | null) => void;
  sortBy: string;
  setSortBy: (v: string) => void;
}) => {
  const [showTechFilter, setShowTechFilter] = useState(false);

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      {/* Поиск */}
      <div className="relative flex-1">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Поиск проектов по названию, описанию..."
          className="w-full pl-9 pr-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
        />
      </div>

      {/* Фильтр по технологиям */}
      <div className="relative">
        <button
          onClick={() => setShowTechFilter(!showTechFilter)}
          className="flex items-center gap-2 px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-xl text-gray-300 hover:text-white transition"
        >
          <FiCode className="w-4 h-4" />
          {selectedTech || 'Технологии'}
          <FiChevronDown className={`w-4 h-4 transition ${showTechFilter ? 'rotate-180' : ''}`} />
        </button>

        {showTechFilter && (
          <div className="absolute top-full left-0 mt-2 z-20 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl p-2 min-w-[200px]">
            <button
              onClick={() => { setSelectedTech(null); setShowTechFilter(false); }}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition ${
                !selectedTech ? 'bg-blue-500/20 text-blue-400' : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              Все технологии
            </button>
            {techFilterOptions.map((tech) => (
              <button
                key={tech}
                onClick={() => { setSelectedTech(tech); setShowTechFilter(false); }}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition ${
                  selectedTech === tech ? 'bg-blue-500/20 text-blue-400' : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Сортировка */}
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-xl text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
      >
        {sortOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};