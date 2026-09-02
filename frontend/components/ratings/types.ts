import { User } from "@/app/types";
import { LucideIcon } from "lucide-react";

export interface UsersByRatingProps {
  users: User[];
}

export type ConfigType = {
  label: string;
  icon: LucideIcon;  
  color: 'blue' | 'purple' | 'emerald';
  bgColor: string;
  borderColor: string;
  textColor: string;
};

