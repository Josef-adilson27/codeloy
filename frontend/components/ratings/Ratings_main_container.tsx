"use client";
import React, { useState } from "react";
import { TabButtons } from "../ui/TabButtons";
import DeveloperList from "./DeveloperList";
import MentorList from "./MentorList";
import TeamleadList from "./TeamleadList";
import { FiUsers } from "react-icons/fi";

const tabs = [
  {
    id: "developer",
    label: "Разработчик",
  },
  {
    id: "teamlead",
    label: "Тимлиды",
  },
  {
    id: "mentor",
    label: "Менторы",
  },
];

export const RatingsMainContainer = () => {
  const [activeTab, setActiveTab] = useState<
    "developer" | "teamlead" | "mentor"
  >("teamlead");

  return (
    <div className="  flex flex-col gap-3 backdrop-blur-sm   h-full  overflow-hidden">


      <div className="card-primary p-6 flex flex-col gap-5">
        <div className="flex flex-col   sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FiUsers className="w-5 h-5 text-blue-400" />
              Пользователи по рейтингу
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              Лучшие разработчики, тимлиды и менторы платформы
            </p>
          </div>
        </div>

       
        <div className="flex gap-2 ">
          {tabs.map((tab, idx) => (
            <TabButtons
              key={idx}
              theme="gray"
              active={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
            >
              {tab.label}
            </TabButtons>
          ))}
        </div>
      </div>

      <div className=" h-full">
        {activeTab === "teamlead" && <TeamleadList />}
        {activeTab === "mentor" && <MentorList />}
        {activeTab === "developer" && <DeveloperList />}
      </div>
    </div>
  );
};
