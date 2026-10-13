import { FiUsers, FiArrowRight, FiCode, FiCheck } from "react-icons/fi";


import { useParams } from "next/navigation";
import { useCreateProjectJoinRequestByDeveloper } from "@/api/join_requests/requests.hooks";
import { UserLevel } from "@/api/auth/types";

import { DeveloperRoleReqiuredForProject, UserPosition } from "@/api/project/types";
import { LEVEL_LABELS } from "@/components/project_create/requireRolesCreate/constants";

const LEVEL_STYLES: Record<UserLevel, string> = {
  JUNIOR: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  MIDDLE: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  SENIOR: "bg-purple-500/10 text-purple-400 border-purple-500/30",
};

export const RoleCard = ({
  requiredRole,
}: {
  teamledId: string;
  requiredRole: DeveloperRoleReqiuredForProject;
}) => {
  const joinRequest = useCreateProjectJoinRequestByDeveloper();

  const params = useParams();
  const projectId = params?.id as string;

  const handleApply = (position: UserPosition, level: UserLevel) => {
    joinRequest.mutateAsync({
      projectId,
      level,
      position: position,
    });
  };

  const total = requiredRole.count;
  const filled = Math.min(Math.max(requiredRole.filledCount, 0), total);

  const isFilled  = filled >= total
  const progressPercent = total > 0 ? Math.round((filled / total) * 100) : 0;

  return (
    <div className="card-primary group relative">
      {/* Градиентная линия сверху */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative flex flex-col h-full">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            {/* Роль и уровень */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-white font-semibold text-base group-hover:text-blue-400 transition-colors duration-300">
                {requiredRole.position}
              </span>
              <span
                className={`text-[10px] px-2.5 py-0.5 rounded-full font-medium border ${LEVEL_STYLES[requiredRole.level]}`}
              >
                {LEVEL_LABELS[requiredRole.level]}
              </span>
            </div>

            {/* Технологии */}
            {requiredRole.techStack && requiredRole.techStack.length > 0 && (
              <div className="mt-3">
                <div className="flex items-center gap-1.5 text-[10px] text-gray-500 mb-1.5">
                  <FiCode className="w-3 h-3" />
                  <span>Технологии</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {requiredRole.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[10px] bg-gray-800/60 text-gray-300 rounded-full border border-gray-700/30 hover:border-blue-500/30 hover:text-blue-400 transition-colors duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                  {requiredRole.techStack.length > 4 && (
                    <span className="px-2 py-0.5 text-[10px] bg-gray-800/60 text-gray-500 rounded-full border border-gray-700/30">
                      +{requiredRole.techStack.length - 4}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Требования */}
            {requiredRole.requirements && (
              <div className="mt-3">
                <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">
                  {requiredRole.requirements}
                </p>
              </div>
            )}

            {/* Прогресс набора */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-semibold text-white">
                  {filled}
                  <span className="text-gray-500 font-normal"> / {total}</span>
                </span>
              </div>
              <div className="w-full h-2 bg-gray-700/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 via-blue-400 to-purple-400 rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Кнопка подачи заявки */}
        <div className="mt-5 pt-4 border-t border-gray-700/30 flex items-center justify-between">
          <button
           
            onClick={() =>
              handleApply(requiredRole.position, requiredRole.level)
            }
            disabled={joinRequest.isPending || isFilled}
            className={`group/btn flex items-center gap-2 h-9 px-4 rounded-xl text-sm font-medium transition-all duration-300 disabled:cursor-default disabled:opacity-60 
          bg-blue-500/10 text-blue-400 border border-blue-500/30 hover:bg-blue-500/20 hover:border-blue-500/50
        `}
          >
            {joinRequest.isPending ? (
              <>
                <span className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-blue-400 border-t-transparent" />
                Отправка...
              </>
            ) : (
              <span className="relative z-10 flex items-center gap-2">
              { isFilled ?  <p>Занято</p>:<p>Подать заявку</p>}  
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
