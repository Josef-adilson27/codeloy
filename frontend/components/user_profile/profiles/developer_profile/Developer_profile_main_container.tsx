import React from "react";

import DeveloperProfileStats from "./DeveloperProfileStats";
import DeveloperProfileProjectsList from "./DeveloperProfileProjectsList";
import { UserEducationSection } from "../UserEducationSection";

import { useRouter } from "next/navigation";
import { DeveloperProfileHeader } from "./DeveloperProfileHeader";
import { FiArrowLeft } from "react-icons/fi";
import TechStackList from "../TechStackList";
import { AboutSection } from "../AboutSection";
import { WorkedProjects } from "../WorkedProjects";
import { User } from "@/api/auth/types";

const DeveloperProfileMainContainer = ({ user }: { user: User }) => {
  const router = useRouter();
  return (
    <div className="min-h-screen text-gray-200  py-6 max-sm:py-0">
      <div className="mx-auto space-y-6">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition"
        >
          <FiArrowLeft className="w-5 h-5" />
          Назад
        </button>

        <DeveloperProfileHeader user={user} />

        <TechStackList techStack={user.techStack} />
        <AboutSection />
        <WorkedProjects />

        <DeveloperProfileStats user={user} />

        <div className="lg:col-span-2 space-y-6">
          <DeveloperProfileProjectsList
            projects={user.developerProjectsDetails || []}
          />
        </div>
      </div>
    </div>
  );
};

export default DeveloperProfileMainContainer;