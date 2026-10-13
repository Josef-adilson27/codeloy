import { ProjectParticipant } from "@/api/project/types";
import { getProjectStatusColor } from "@/helpers/helpers";

interface ProjectHeaderProps {
  name: string;
  status: string;
  level: string;
  isActive: boolean;
  teamlead: ProjectParticipant;
}

export const ProjectHeader = ({
  name,
  status,
  level,
  teamlead,
}: ProjectHeaderProps) => {
  return (
    <div className=" border-b pb-5 px-2 border-white/10 ">
      <div className="flex   gap-4">
        <div className="flex">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            {name}
          </h1>
          <div className="flex items-center ">
            <span
              className={`rounded-full h-max px-3 mx-2 text-sm font-medium backdrop-blur-sm ${getProjectStatusColor(status)}`}
            >
              {status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
