import type {
  VotingProject,
  VotingProjectStatus,
} from "@/api/project-votes_api/types";

export const VOTE_TECH_PRESETS = [
  "TypeScript",
  "React",
  "Next.js",
  "NestJS",
  "Node.js",
  "PostgreSQL",
  "Vue",
  "Python",
] as const;

export const VOTE_STATUS_META: Record<
  VotingProjectStatus,
  { label: string; textClass: string }
> = {
  OPEN_FOR_TEAMLEAD: {
    label: "Ищет тимлида",
    textClass: "text-amber-300",
  },
  PICKED_BY_TEAMLEAD: {
    label: "Есть тимлид",
    textClass: "text-emerald-400",
  },
  LAUNCHED: {
    label: "Запущен",
    textClass: "text-blue-300",
  },
  ARCHIVED: {
    label: "Архив",
    textClass: "text-gray-400",
  },
};

export const getVoteTitle = (project: Pick<VotingProject, "name" | "title">) =>
  project.name || project.title || "Без названия";

export const getVoteCount = (
  project: Pick<VotingProject, "votes" | "votesList">,
) => project.votesList?.length ?? project.votes ?? 0;

export const pluralizeRu = (
  count: number,
  forms: [string, string, string],
): string => {
  const abs = Math.abs(count) % 100;
  const lastDigit = abs % 10;
  if (abs > 10 && abs < 20) return forms[2];
  if (lastDigit > 1 && lastDigit < 5) return forms[1];
  if (lastDigit === 1) return forms[0];
  return forms[2];
};
