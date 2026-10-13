// components/profile/TeamleadProfileMainContainer.tsx
"use client";
import { User } from "@/types/user";
import { TeamleadProfileStats } from "./TeamleadProfileStats";
import { TeamleadProfileHeader } from "./TeamleadProfileHeader";
import { TeamleadProfileProjectsList } from "./TeamleadProfileProjectsList";
import { UserEducationSection } from "../UserEducationSection";
import { BackButton } from "@/components/ui/BackButton";

export function TeamleadProfileMainContainer({ user }: { user: User }) {


  return (
    <div className="min-h-screen text-gray-200 px-4 sm:px-6 lg:px-8 py-6">
      <div className="mx-auto space-y-6">
     <BackButton/>

       
        <TeamleadProfileHeader user={user} />

        {/* Статистика */}
        <TeamleadProfileStats user={user} />

        {/* Контент */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <TeamleadProfileProjectsList
              projects={user.teamleadProjectsDetails || []}
            />
          </div>

          <div className="space-y-6">
            <UserEducationSection education={user.education } />
     
          </div>
        </div>
      </div>
    </div>
  );
}
