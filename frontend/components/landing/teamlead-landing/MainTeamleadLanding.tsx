import React from "react";
import TeamleadHero from "./TeamleadHero";
import FAQ from "../shared/FAQ";
import { benefits, faqs, steps } from "./consts";
import  HowItWorks  from "../shared/HowItworks";
import TeamleadProblemSolution from "./TeamleadProblemSolution";
import { Benefits } from "../shared/Benefits";
import {  TeamleadBenefitsText } from "./TeamleadBenefitsText";



export const MainTeamleadLanding = () => {
  return (
    <div className="flex flex-col py-[50px]">
      <TeamleadHero />
      <TeamleadBenefitsText/>
      <div className="py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Как это <span className="text-blue">работает</span>
          </h2>
          <p className="mt-4 text-muted-foreground">Всего 4 шага отделяют тебя от реального командного опыта </p>
        </div>
        <HowItWorks steps={steps} />
      </div>
      <TeamleadProblemSolution />
      <Benefits features={benefits}/>
      <FAQ faqs={faqs} />
    </div>
  );
};
