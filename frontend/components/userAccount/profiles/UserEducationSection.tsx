import { Education } from "@/types/user";
import { FaGraduationCap } from "react-icons/fa6";

export const UserEducationSection = ({
  education,
}: {
  education: Education;
}) => {
  if (Object.keys(education).length === 0) {
    return (
      <div className="card-primary text-center">
        <FaGraduationCap className="w-8 h-8 mx-auto text-gray-600 mb-2" />
        <p className="text-sm text-gray-400">Образование не добавлено</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-5 space-y-4">
      <h3 className="text-sm font-medium text-gray-400 flex items-center gap-2">
        <FaGraduationCap className="w-4 h-4 text-blue-400" />
        Образование
      </h3>

      <div className="border-b border-gray-700/30 last:border-0 pb-3 last:pb-0">
        <p className="text-white font-medium">{education.institution}</p>
        <p className="text-sm text-gray-400">{education.specialization}</p>
        <p className="text-xs text-gray-500">{education.degree}</p>
        <p className="text-xs text-gray-500">
          {education.startDate} —{" "}
          {education.isCurrent ? "Настоящее время" : education.endDate}
        </p>
        {education.grade && (
          <p className="text-xs text-gray-400 mt-1">
            Средний балл: {education.grade}
          </p>
        )}
      </div>
    </div>
  );
};
