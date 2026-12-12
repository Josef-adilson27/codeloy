import { FiInfo } from "react-icons/fi";

import { getRoleDisplayName } from "./roleNames";
import { DeveloperRoleReqiuredForProject } from "@/api/project/types";
import { LEVEL_LABELS } from "@/components/project_create/requireRolesCreate/constants";
import CardTechStackList from "@/components/ui/techStackLists/CardTechStackList";

export const SelectedRequirementInfo = ({
  requirement,
}: {
  requirement: DeveloperRoleReqiuredForProject;
}) => (
  <div className="p-3 bg-gray-800/30 border border-gray-700/30 rounded-xl">
    <div className="flex items-start gap-2">
      <FiInfo className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-white">
          {getRoleDisplayName(requirement.position)}
          <span className="text-gray-400 text-xs ml-2">
            Уровень: {LEVEL_LABELS[requirement.level] || requirement.level}
          </span>
        </p>
        {requirement.requirements && (
          <p className="text-xs text-gray-400 mt-1">{requirement.requirements}</p>
        )}
        <CardTechStackList
          techStack={requirement.techStack}
          maxVisible={6}
          size={14}
          showLabels
          singleLine={false}
          emptyText={null}
          className="mt-2"
        />
        <p className="text-xs text-gray-500 mt-2">
          Осталось мест: {requirement.count}
        </p>
      </div>
    </div>
  </div>
);