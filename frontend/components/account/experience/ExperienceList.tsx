// components/profile/experience/ExperienceList.tsx
"use client";
import { ExperienceCard } from "./ExperienceCard";
import { UserExperienceType } from "./types";

interface ExperienceListProps {
  experiences: UserExperienceType[];
  isOwner: boolean;
  onEdit: (exp: UserExperienceType) => void;
  onDelete: (id: string) => void;
}

export const ExperienceList = ({
  experiences,
  isOwner,
  onEdit,
  onDelete,
}: ExperienceListProps) => {
  const sorted = [...experiences].sort((a, b) => {
    if (a.isCurrent && !b.isCurrent) return -1;
    if (!a.isCurrent && b.isCurrent) return 1;
    return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
  });

  const currentJob = sorted.find((e) => e.isCurrent);
  const pastJobs = sorted.filter((e) => !e.isCurrent);

  return (
    <div className="space-y-4">
      {currentJob && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Текущее место работы
          </h4>
          <ExperienceCard
            experience={currentJob}
            isOwner={isOwner}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>
      )}

      {pastJobs.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gray-500" />
            Прошлый опыт
          </h4>
          <div className="space-y-3">
            {pastJobs.map((exp) => (
              <ExperienceCard
                key={exp.id}
                experience={exp}
                isOwner={isOwner}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
