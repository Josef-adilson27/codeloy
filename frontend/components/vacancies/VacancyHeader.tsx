
import { getEmploymentTypeLabel, getLocationTypeLabel } from "./utils";
import { getLevelColor } from "@/helpers/helpers";
import { Vacancy } from "@/types/vacancy";
import { FaAward, FaBuilding } from "react-icons/fa6";
import { FiAlertCircle, FiBookmark, FiBriefcase, FiCheckCircle, FiClock, FiMapPin, FiSend, FiShare } from "react-icons/fi";

type VacancyHeaderProps = {
  vacancy: Vacancy;
  onSave: (id: string) => void;
  onShare: (id: string) => void;
  isSaved: boolean;
};


export const VacancyHeader = ({ vacancy, onSave, onShare, isSaved }: VacancyHeaderProps) => {
  return (
    <div className="flex items-start justify-between gap-4">
      {/* Логотип и название */}
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-xl bg-gray-800/50 border border-gray-700 flex items-center justify-center flex-shrink-0 overflow-hidden">
          {vacancy.companyLogo ? (
            <img src={vacancy.companyLogo} alt={vacancy.company} className="w-full h-full object-cover" />
          ) : (
            <FaBuilding className="w-7 h-7 text-gray-500" />
          )}
        </div>
        <div>
          <div className="flex items-center flex-wrap gap-2">
            <h2 className="text-xl md:text-2xl font-bold text-white">{vacancy.title}</h2>
            {vacancy.isFeatured && (
              <span className="px-2 py-0.5 bg-gradient-to-r from-amber-500/20 to-amber-500/10 border border-amber-500/30 text-amber-400 text-xs rounded-full flex items-center gap-1">
                <FaAward className="w-3 h-3" />
                Рекомендуем
              </span>
            )}
            {vacancy.isActive ? (
              <span className="px-2 py-0.5 bg-green-500/20 border border-green-500/30 text-green-400 text-xs rounded-full flex items-center gap-1">
                <FiCheckCircle className="w-3 h-3" />
                Активна
              </span>
            ) : (
              <span className="px-2 py-0.5 bg-red-500/20 border border-red-500/30 text-red-400 text-xs rounded-full flex items-center gap-1">
                <FiAlertCircle className="w-3 h-3" />
                Закрыта
              </span>
            )}
          </div>
          <p className="text-gray-400 text-sm mt-0.5">{vacancy.company}</p>
          <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <FiMapPin className="w-3.5 h-3.5" />
              {vacancy.location}
            </span>
            <span className="flex items-center gap-1">
              <FiBriefcase className="w-3.5 h-3.5" />
              {getEmploymentTypeLabel(vacancy.employmentType)}
            </span>
            <span className="flex items-center gap-1">
              <FiClock className="w-3.5 h-3.5" />
              {getLocationTypeLabel(vacancy.locationType)}
            </span>
            <span className={`px-2 py-0.5 rounded-full text-xs border ${getLevelColor(vacancy.level)}`}>
              {vacancy.level}
            </span>
          </div>
        </div>
      </div>

      {/* Действия */}
      <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
        <button className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition text-sm font-medium flex items-center gap-2">
          <FiSend className="w-4 h-4" />
          Откликнуться
        </button>
        <div className="flex gap-1.5">
          <button
            onClick={() => onSave(vacancy.id)}
            className="p-2 bg-gray-800/50 hover:bg-gray-700/50 rounded-lg transition text-gray-400 hover:text-white"
            title={isSaved ? 'Убрать из избранного' : 'В избранное'}
          >
            <FiBookmark className={`w-4 h-4 ${isSaved ? 'fill-yellow-400 text-yellow-400' : ''}`} />
          </button>
          <button
            onClick={() => onShare(vacancy.id)}
            className="p-2 bg-gray-800/50 hover:bg-gray-700/50 rounded-lg transition text-gray-400 hover:text-white"
            title="Поделиться"
          >
            <FiShare className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
