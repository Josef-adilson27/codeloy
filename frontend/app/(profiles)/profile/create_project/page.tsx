import { CreateProjectContainer } from "@/components/project_create/Create_project_container";
import React from "react";

const Page = () => {
  return (
    <div className="min-h-[calc(100vh-100px)] p-10 max-lg:p-5 max-md:p-2 gap-3 flex flex-wrap">
      <CreateProjectContainer />
    </div>
  );
};

export default Page;

