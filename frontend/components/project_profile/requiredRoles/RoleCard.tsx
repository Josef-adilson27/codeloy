"use client";

import { FiCheck, FiCode } from "react-icons/fi";
import { useCreateProjectJoinRequestByDeveloper } from "@/api/join_requests/requests.hooks";
import { UserLevel, UserRole } from "@/api/auth/types";
import {
  DeveloperRoleReqiuredForProject,
  ProjectStatus,
  UserPosition,
} from "@/api/project/types";
import {
  LEVEL_LABELS,
  POSITION_LABELS,
} from "@/components/project_create/requireRolesCreate/constants";

const LEVEL_STYLES: Record<UserLevel, string> = {
  JUNIOR: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
  MIDDLE: "bg-blue-500/10 text-blue-400 border-blue-500/25",
  SENIOR: "bg-purple-500/10 text-purple-400 border-purple-500/25",
};

interface RoleCardProps {
  projectId: string;
  requiredRole: DeveloperRoleReqiuredForProject;
  projectStatus: ProjectStatus;
  isTeamlead: boolean;
  isParticipant: boolean;
  viewerRole?: UserRole;
}

export const RoleCard = ({
  projectId,
  requiredRole,
  projectStatus,
  isTeamlead,
  isParticipant,
  viewerRole,
}: RoleCardProps) => {
  const joinRequest = useCreateProjectJoinRequestByDeveloper();

  const total = Math.max(0, requiredRole.count);
  const filled = Math.min(Math.max(requiredRole.filledCount, 0), total);
  const isFilled = total > 0 ? filled >= total : true;
  const progressPercent = total > 0 ? Math.round((filled / total) * 100) : 0;

  const positionLabel =
    POSITION_LABELS[requiredRole.position] ?? requiredRole.position;
  const levelLabel =
    LEVEL_LABELS[requiredRole.level] ?? requiredRole.level;

  const canApply =
    !isFilled &&
    !isTeamlead &&
    !isParticipant &&
    projectStatus === "ACTIVE" &&
    (!viewerRole || viewerRole === "DEVELOPER") &&
    !joinRequest.isSuccess;

  const getButtonLabel = () => {
    if (joinRequest.isPending) return "Отправка...";
    if (joinRequest.isSuccess) return "Заявка отправлена";
    if (isTeamlead) return "Ваш проект";
    if (isParticipant) return "Вы в команде";
    if (projectStatus === "PAUSED") return "Набор на паузе";
    if (projectStatus === "COMPLETED" || projectStatus === "ARCHIVED") {
      return "Проект завершён";
    }
    if (isFilled) return "Мест нет";
    if (viewerRole && viewerRole !== "DEVELOPER") {
      return "Для разработчиков";
    }
    return "Подать заявку";
  };

  const handleApply = (position: UserPosition, level: UserLevel) => {
    if (!canApply || joinRequest.isPending) return;
    joinRequest.mutate({
      projectId,
      level,
      position,
    });
  };

  return (
    <div className="card-primary p-5 flex flex-col justify-between gap-4 hover:border-gray-700/80 transition-colors">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-white leading-snug">
            {positionLabel}
          </h3>
          <span
            className={`shrink-0 text-[11px] px-2 py-0.5 rounded-md font-medium border ${
              LEVEL_STYLES[requiredRole.level] ??
              "bg-gray-800 text-gray-300 border-gray-700"
            }`}
          >
            {levelLabel}
          </span>
        </div>

        {requiredRole.techStack && requiredRole.techStack.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {requiredRole.techStack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] bg-gray-900/80 text-gray-300 rounded-md border border-gray-800"
              >
                <FiCode className="w-3 h-3 text-blue-400 shrink-0" />
                {tech}
              </span>
            ))}
            {requiredRole.techStack.length > 5 && (
              <span className="px-2 py-0.5 text-[11px] bg-gray-900/80 text-gray-400 rounded-md border border-gray-800 tabular-nums">
                +{requiredRole.techStack.length - 5}
              </span>
            )}
          </div>
        )}

        {requiredRole.requirements?.trim() && (
          <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
            {requiredRole.requirements}
          </p>
        )}
      </div>

      <div className="space-y-3 pt-3 border-t border-gray-800/80">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-500">Занято мест</span>
            <span className="font-medium text-white tabular-nums">
              {filled}
              <span className="text-gray-500 font-normal"> / {total}</span>
            </span>
          </div>
          <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isFilled ? "bg-emerald-500" : "bg-blue-500"
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleApply(requiredRole.position, requiredRole.level)}
          disabled={!canApply || joinRequest.isPending}
          className={`w-full h-9 px-3.5 rounded-lg text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors border whitespace-nowrap ${
            joinRequest.isSuccess
              ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30 cursor-default"
              : canApply
                ? "bg-blue-500/15 text-blue-300 border-blue-500/30 hover:bg-blue-500/25 hover:text-white cursor-pointer"
                : "bg-gray-900/70 text-gray-500 border-gray-800 cursor-not-allowed"
          }`}
        >
          {joinRequest.isPending && (
            <span className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-blue-400 border-t-transparent" />
          )}
          {joinRequest.isSuccess && <FiCheck className="w-4 h-4" />}
          <span>{getButtonLabel()}</span>
        </button>
      </div>
    </div>
  );
};
