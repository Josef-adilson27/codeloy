import { PROJECT_AREA_OPTIONS } from "@/constants/areas";
import { TECH_CATALOG, TECH_STACK_PRESETS } from "@/constants/technologies";
import { TechIcon } from "../ui/techStackLists/TechIcon";

export const areaOptions = PROJECT_AREA_OPTIONS;

export const TECHNOLOGIES_WITH_ICONS = TECH_CATALOG.map(
  (tech) => ({
    value: tech.name,
    label: tech.name,
    icon: <TechIcon tech={tech} size={16} />,
  }),
);

export const QUICK_TECH_SUGGESTIONS = TECH_STACK_PRESETS;