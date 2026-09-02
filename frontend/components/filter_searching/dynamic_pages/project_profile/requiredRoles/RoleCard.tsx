import { Level } from "@/components/project_create/RolesSelector";
import {
  FiUsers,
  FiPlus,
  FiArrowRight,
  FiCheckCircle,
  FiCode,
} from "react-icons/fi";
import { LEVEL_LABELS } from "./RequiredRolesList";
import { DeveloperRoleReqiuredForProject } from "@/components/project_create/DeveloperRolesCreator";

import { useParams } from "next/navigation";
import { useCreateProjectJoinRequestByDeveloper } from "@/api/join_requests/requests.hooks";


export const RoleCard = ({
  teamledId,
  role,
}: {
  teamledId: string;
  role: DeveloperRoleReqiuredForProject;
  isApplied?: boolean;
}) => {


  const joinRequest = useCreateProjectJoinRequestByDeveloper();

  const params = useParams();
  const projectId = params?.id as string;

  const handleApply = (role: string, level: Level) => {

    joinRequest.mutateAsync({
      projectId,
      level,
      position:"FRONTEND_DEVELOPER"
    });
  };

  return (
    <div
      className={`
      group relative bg-gradient-to-br from-gray-800/40 to-gray-900/40 
      border border-gray-700/30 rounded-2xl p-6 
      hover:border-blue-500/40 transition-all duration-300 
      hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-blue-500/10
    `}
    >
      {/* Декоративные элементы */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-all duration-500" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/5 rounded-full blur-3xl group-hover:bg-purple-500/10 transition-all duration-500" />

      {/* Градиентная линия сверху */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative flex flex-col h-full">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            {/* Роль и уровень */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-white font-semibold text-base group-hover:text-blue-400 transition-colors duration-300">
                {role.role}
              </span>
              <span
                className={`
                text-[10px] px-2.5 py-0.5 rounded-full font-medium border
             
              `}
              >
                {LEVEL_LABELS[role.level]}
              </span>
            </div>

            {/* Технологии */}
            {role.techStack && role.techStack.length > 0 && (
              <div className="mt-3">
                <div className="flex items-center gap-1.5 text-[10px] text-gray-500 mb-1.5">
                  <FiCode className="w-3 h-3" />
                  <span>Технологии</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {role.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[10px] bg-gray-800/60 text-gray-300 rounded-full border border-gray-700/30 hover:border-blue-500/30 hover:text-blue-400 transition-colors duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                  {role.techStack.length > 4 && (
                    <span className="px-2 py-0.5 text-[10px] bg-gray-800/60 text-gray-500 rounded-full border border-gray-700/30">
                      +{role.techStack.length - 4}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Требования */}
            {role.requirements && (
              <div className="mt-3">
                <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">
                  {role.requirements}
                </p>
              </div>
            )}

            {/* Количество мест */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-gray-500 flex items-center gap-1.5">
                  <FiUsers className="w-3 h-3" />
                  Требуется специалистов
                </span>
                <span className="text-sm font-semibold text-white">
                  {role.count}
                </span>
              </div>
              <div className="w-full h-2 bg-gray-700/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 via-blue-400 to-purple-400 rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: "0%",
                    backgroundSize: "200% 100%",
                  }}
                />
              </div>
              {/* Анимированные точки для красоты */}
              <div className="flex justify-end mt-1 gap-1">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1 h-1 rounded-full bg-blue-400/30"
                    style={{
                      animation: `pulse 2s ease-in-out ${i * 0.3}s infinite`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Кнопка подачи заявки */}
        <div className="mt-5 pt-4 border-t border-gray-700/30 flex items-center justify-between">
          <div className="text-[10px] text-gray-500">
            {role.count > 1 ? (
              <span>
                Мест:{" "}
                <span className="text-white font-medium">{role.count}</span>
              </span>
            ) : (
              <span>1 место</span>
            )}
          </div>
          <button
            onClick={() => handleApply(role.role, role.level)}
            className={`
              group/btn relative px-5 py-2.5 text-xs font-medium rounded-xl 
              transition-all duration-300 flex items-center gap-2 overflow-hidden
              
            `}
          >
            <span className="relative z-10 flex items-center gap-2">
              <FiPlus className="w-4 h-4 group-hover/btn:rotate-90 transition-transform duration-300" />
              Подать заявку
              <FiArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all duration-300" />
            </span>
          </button>
        </div>
      </div>


    </div>
  );
};
