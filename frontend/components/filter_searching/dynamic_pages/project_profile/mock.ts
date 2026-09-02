import { Level } from "@/components/project_create/RolesSelector";

export type ProjectRoleView = {
  role: string;
  level: Level;
  requirements: string;
  count: number;
  techSteck: string[];
}[];

export const MOCK_REQUIREMENTS: ProjectRoleView = [
  {
    role: "frontend",
    level: "MIDDLE",
    requirements: "",
    techSteck: [],
    count: 3,
  },
  {
    role: "backend",
    level: "MIDDLE",
    requirements: "",
    techSteck: [],
    count: 3,
  },
  {
    role: "backend",
    level: "SENIOR",
    requirements: "",
    techSteck: [],
    count: 1,
  },
  {
    role: "backend",
    level: "SENIOR",
    requirements: "",
    techSteck: [],
    count: 1,
  },
  {
    role: "backend",
    level: "SENIOR",
    requirements: "",
    techSteck: [],
    count: 1,
  },
];
