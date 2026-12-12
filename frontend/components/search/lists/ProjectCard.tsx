"use client";
import { memo } from "react";

import { getProjectStatusColor, getProjectStatusText } from "@/helpers/helpers";

import { FiCheckCircle, FiGitPullRequest, FiUsers } from "react-icons/fi";
import { LuFolderGit } from "react-icons/lu";
import { Project } from "@/api/project/types";
import CardTechStackList from "@/components/ui/techStackLists/CardTechStackList";

const ProjectCard = memo(({ project }: { project: Project }) => {
  const techStack = Array.isArray(project.techStack) ? project.techStack : [];
  const teamCount = project.teamSize ?? project.currentTeamCount ?? 0;

  return (
    <div className=" p-5 card-primary hover:border-blue-500/50 hover:shadow-lg transition-all duration-200 cursor-pointer group">
      <div className="flex items-start gap-4">
        <div className="p-2 rounded-lg bg-blue-600/20">
          <LuFolderGit className="w-8 h-8 text-blue-400" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-white group-hover:text-blue-400 transition">
              {project.name}
            </h3>
            <span
              className={`px-2 py-0.5 text-xs rounded-full ${getProjectStatusColor(project.status)}`}
            >
              {getProjectStatusText(project.status)}
            </span>
          </div>

          <p className="text-sm text-gray-400 mt-1 line-clamp-2">
            {project.description}
          </p>

          <CardTechStackList techStack={techStack} />

          <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <FiUsers className="w-3 h-3" />
              <span>
                {teamCount}/{project.maxTeamCount} участников
              </span>
            </div>
            <div className="flex items-center gap-1">
              <FiCheckCircle className="w-3 h-3" />
              <span>
                {project.tasksCompleted}/{project.tasksTotal} задач
              </span>
            </div>
            <div className="flex items-center gap-1">
              <FiGitPullRequest className="w-3 h-3" />
              <span>6PR</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

ProjectCard.displayName = "ProjectCard";

export default ProjectCard;
