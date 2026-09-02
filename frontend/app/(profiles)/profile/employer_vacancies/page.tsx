"use client";

import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { TabButtons } from "@/components/ui/TabButtons";
import {
  AllVacancyCardList,
  MyVacancyCardList,
} from "@/components/for_employer_role/vacancies/VacancyCardList";
import Link from "next/link";
import React, { useState } from "react";

const tabs = [
  {
    id: "myVacancies",
    label: "Мои вакансии",
    description: "Участие в проектах",
  },
  {
    id: "vacancies",
    label: "Все вакансии",
    description: "Основная информация",
  },
];

const Page = () => {
  const [activeTab, setActiveTab] = useState<"myVacancies" | "vacancies">(
    "myVacancies",
  );

  return (
    <div className="px-10 flex flex-col gap-5">
      <div className="flex gap-1 w-100">
        {tabs.map((tab) => (
          <TabButtons
            key={tab.id}
            theme="gray"
            active={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
          >
            {tab.label}
          </TabButtons>
        ))}
      </div>
      {activeTab == "myVacancies" ? (
        <>
        <Link href="/profile/vacancies/create">
          <PrimaryButton>
            <span>Создать вакансию</span>
          </PrimaryButton>
        </Link>
          <MyVacancyCardList />
        </>
      ) : (
        <AllVacancyCardList />
      )}
    </div>
  );
};

export default Page;
