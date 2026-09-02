import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";

import { getProjectStatusColor, getProjectStatusText } from "@/helpers/helpers";

interface ProjectHeaderProps {
  name: string;
  status: string;
  level: string;
  isActive: boolean;
}

export const ProjectHeader = ({
  name,
  status,
  level,

}: ProjectHeaderProps) => {

  const { user } = useCurrentProfileUser();
  
  return (
    <div className=" border-b pb-5 px-2 border-white/10 ">
      <div className="flex flex-wrap justify-between items-start gap-4">
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            {name}
          </h1>
          <div className="flex flex-wrap gap-2">
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm ${getProjectStatusColor(status)}`}
            >
              {status}
            </span>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm ${getProjectStatusText(level)}`}
            >
              Уровень: {level}
            </span>
          </div>
        </div>


      </div>
    </div>
  );
};
