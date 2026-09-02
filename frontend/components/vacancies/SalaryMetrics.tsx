import { formatDate } from "@/helpers/helpers";

import { formatSalary } from "./utils";
import { Vacancy } from "@/types/vacancy";
import { FiCalendar, FiEye, FiUsers } from "react-icons/fi";


export const SalaryMetrics = ({ vacancy }: { vacancy: Vacancy }) => {
  return (
    <div className="flex flex-wrap items-center justify-between mt-4 pt-4 border-t border-gray-700/30">
      <div className="flex items-center gap-6">
        <div>
          <p className="text-xl font-bold text-green-400">
            {formatSalary(
              vacancy.salary.from,
              vacancy.salary.to,
              vacancy.salary.currency,
              vacancy.salary.period,
            )}
          </p>
          <p className="text-xs text-gray-500">до вычета налогов</p>
        </div>
        <div className="flex gap-4 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <FiUsers className="w-4 h-4" />
            {vacancy.applicantsCount} откликов
          </span>
          <span className="flex items-center gap-1">
            <FiEye className="w-4 h-4" />
            {vacancy.viewsCount} просмотров
          </span>
        </div>
      </div>
      <div className="text-sm text-gray-500 flex items-center gap-1">
        <FiCalendar className="w-3.5 h-3.5" />
        Опубликовано: {formatDate(vacancy.createdAt)}
      </div>
    </div>
  );
};
