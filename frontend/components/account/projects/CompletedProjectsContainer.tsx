import React, { useState } from "react";
import { FiUser } from "react-icons/fi";
import { LuFolderGit } from "react-icons/lu";
import { TabSlider } from "../TabSlider";
import CompletedProjectsList from "./CompletedProjectsList";
import { MyPersonalProjects } from "./MyPersonalProjects";

const CompletedProjectsContainer = () => {


  const [activeTab, setActiveTab] = useState<
    "main" | "education" | "projects" | "subscription" | "photos" | "experience"
  >("experience");


  return (
    <div>
     <CompletedProjectsList/>
     <p>ss</p>
    <MyPersonalProjects />
    </div>
  );
};

export default CompletedProjectsContainer;
