 export type TechItem = {
  name: string;
  icon: string;
};

export type TechCategory =
  | "frontend"
  | "backend"
  | "database"
  | "devops"
  | "mobile"
  | "testing"
  | "ai"
  | "design"
  | "architecture";

export interface TechDefinition extends TechItem {
  category: TechCategory;
  aliases?: readonly string[];
  invertOnDark?: boolean;
  isPreset?: boolean;
  inSearchFilter?: boolean;
  inProjectFilter?: boolean;
}



export type AreaItem = {
  name: string;
  icon: string;
};

export interface AreaOption {
  value: string;
  label: string;
  icon?: string;
}