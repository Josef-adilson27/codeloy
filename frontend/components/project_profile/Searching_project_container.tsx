"use client";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { Project, ProjectParticipant } from "@/api/project/types";
import { ProjectHeader } from "./ProjectHeader";
import { ProjectDescription } from "./Description";
import { TeamSection } from "./teamSection/TeamSection";
import { ProjectRolesView } from "./requiredRoles/RequiredRolesList";
import { ProjectStats } from "./ProjectStats";
import { ProjectAdrSection } from "./ProjectAdrSection";

interface SearchingProjectContainerProps {
  project: Project;
  participants: ProjectParticipant[];
}

export const SearchingProjectContainer = ({
  project,
  participants = [],
}: SearchingProjectContainerProps) => {
  const { user } = useAppUserData();

  const resolvedParticipants =
    participants.length > 0 ? participants : (project.participants ?? []);

  const activeParticipants = resolvedParticipants.filter(
    (p) => !p.status || p.status === "ACTIVE",
  );

  const resolvedTeamleadId =
    project.teamleadId ?? project.teamleadCreatorId ?? "";

  const teamlead =
    activeParticipants.find((p) => p.role === "TEAMLEAD") ??
    resolvedParticipants.find((p) => p.userId === resolvedTeamleadId);

  const isTeamlead = Boolean(
    user?.id &&
    (resolvedTeamleadId === user.id ||
      activeParticipants.some(
        (p) => p.userId === user.id && p.role === "TEAMLEAD",
      )),
  );

  const isParticipant = Boolean(
    user?.id && activeParticipants.some((p) => p.userId === user.id),
  );

  return (
    <div className="w-full mx-auto w-full px-3 sm:px-6 pb-10 space-y-6">
      <ProjectHeader
        project={project}
        teamlead={teamlead}
        isTeamlead={isTeamlead}
        isParticipant={isParticipant}
      />

      <ProjectStats
        project={project}
        activeParticipantsCount={activeParticipants.length}
      />

      <ProjectDescription
        description={project.description}
        markdownContent={project.markdownContent}
        techStack={project.techStack ?? []}
      />

      <ProjectRolesView
        projectId={project.id}
        requirements={project.requiredRoles ?? []}
        projectStatus={project.status}
        isTeamlead={isTeamlead}
        isParticipant={isParticipant}
        viewerRole={user?.role}
      />

      <TeamSection participants={resolvedParticipants} />

      <ProjectAdrSection adrContent={project.adrContent} />
    </div>
  );
};
