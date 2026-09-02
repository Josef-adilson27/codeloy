"use client";

import { Level } from "@/components/project_create/RolesSelector";
import {
  FiUsers,
  FiPlus,
  FiArrowRight,
  FiCheckCircle,
  FiCode,
} from "react-icons/fi";

import { DeveloperRoleReqiuredForProject } from "@/components/project_create/DeveloperRolesCreator";
import { RoleCard } from "./RoleCard";

export const LEVEL_LABELS: Record<Level, string> = {
  JUNIOR: "Junior",
  MIDDLE: "Middle",
  SENIOR: "Senior",
};


export const ProjectRolesView = ({
  teamledId,
  requirements,
}: {
  teamledId:string,
  requirements: DeveloperRoleReqiuredForProject[];
  onApply?: (role: string) => void;
}) => {
  if (!requirements || requirements.length === 0) {
    return (
      <div className="bg-gray-800/20 border border-gray-700/30 rounded-2xl p-12 text-center">
        <FiUsers className="w-12 h-12 text-gray-600 mx-auto mb-3" />
        <p className="text-gray-400 text-sm">Роли для проекта не указаны</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <FiUsers className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Команда проекта</h2>
            <p className="text-xs text-gray-500">
              {requirements.length}{" "}
              {requirements.length === 1 ? "роль" : "роли"} в команде
            </p>
          </div>
        </div>

        {/* Бейдж с общим количеством */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-800/50 border border-gray-700/30 rounded-lg">
          <span className="text-xs text-gray-400">Всего мест:</span>
          <span className="text-sm font-semibold text-white">
            {requirements.reduce((sum, r) => sum + r.count, 0)}
          </span>
        </div>
      </div>

      {/* Сетка карточек */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {requirements.map((role, index) => (
          <RoleCard
           teamledId={teamledId}
            key={`${role.position}-${index}`}
            role={role}
     
          />
        ))}
      </div>
    </div>
  );
};
