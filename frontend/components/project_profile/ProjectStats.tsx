import { Project } from "@/api/project/types";
import { formatRuDate } from "@/components/user_profile/profiles/types";
import {
  FiCalendar,
  FiCheckSquare,
  FiTarget,
  FiUsers,
} from "react-icons/fi";

interface ProjectStatsProps {
  project: Project;
  activeParticipantsCount: number;
}

const pluralizeSeats = (count: number) => {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return "место";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "места";
  return "мест";
};

export const ProjectStats = ({
  project,
  activeParticipantsCount,
}: ProjectStatsProps) => {
  const teamCount = Math.max(
    project.currentTeamCount ?? 0,
    activeParticipantsCount,
  );
  const maxTeamCount = project.maxTeamCount ?? 0;
  const freeSlots = Math.max(0, maxTeamCount - teamCount);
  const progress = Math.min(100, Math.max(0, Math.round(project.progress ?? 0)));
  const tasksCompleted = project.tasksCompleted ?? 0;
  const tasksTotal = project.tasksTotal ?? 0;

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <div className="card-primary p-4 flex items-start gap-3">
        <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 shrink-0">
          <FiCalendar className="w-4 h-4 text-blue-400" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] uppercase tracking-wider text-gray-500">
            Дата создания
          </p>
          <p className="text-base sm:text-lg font-semibold text-white mt-1 tabular-nums truncate">
            {formatRuDate(project.createdAt) ?? "Не указана"}
          </p>
        </div>
      </div>

      <div className="card-primary p-4 flex items-start gap-3">
        <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 shrink-0">
          <FiUsers className="w-4 h-4 text-purple-400" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] uppercase tracking-wider text-gray-500">
            Команда
          </p>
          <p className="text-base sm:text-lg font-semibold text-white mt-1 tabular-nums truncate">
            {teamCount}
            {maxTeamCount > 0 ? (
              <span className="text-gray-500 font-normal"> / {maxTeamCount}</span>
            ) : null}
          </p>
          {maxTeamCount > 0 && (
            <p
              className={`text-xs mt-1 truncate tabular-nums ${
                freeSlots > 0 ? "text-emerald-400" : "text-gray-500"
              }`}
            >
              {freeSlots > 0
                ? `Свободно ${freeSlots} ${pluralizeSeats(freeSlots)}`
                : "Команда укомплектована"}
            </p>
          )}
        </div>
      </div>

      <div className="card-primary p-4 flex items-start gap-3">
        <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 shrink-0">
          <FiTarget className="w-4 h-4 text-emerald-400" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] uppercase tracking-wider text-gray-500">
            Прогресс
          </p>
          <p className="text-base sm:text-lg font-semibold text-white mt-1 tabular-nums">
            {progress}%
          </p>
          <div className="w-full bg-gray-800 rounded-full h-1.5 mt-2 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                progress >= 100 ? "bg-emerald-500" : "bg-blue-500"
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="card-primary p-4 flex items-start gap-3">
        <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 shrink-0">
          <FiCheckSquare className="w-4 h-4 text-amber-400" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] uppercase tracking-wider text-gray-500">
            Выполнено задач
          </p>
          <p className="text-base sm:text-lg font-semibold text-white mt-1 tabular-nums truncate">
            {tasksCompleted}
            <span className="text-gray-500 font-normal"> / {tasksTotal}</span>
          </p>
          {tasksTotal === 0 && (
            <p className="text-xs text-gray-500 mt-1 truncate">
              Задач пока нет
            </p>
          )}
        </div>
      </div>
    </section>
  );
};