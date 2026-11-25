import React from "react";
import { Hero } from "./Hero";
import { Benefits } from "@/components/landing/Benefits";
import { faqs, features, steps } from "./consts";

import { RolesSection } from "./RolesSection";
import HowItWorks from "@/components/landing/HowItworks";
import FAQ from "@/components/landing/FAQ";

export const MainLanding = () => {
  return (
    <div className="relative overflow-hidden">

      <div
        aria-hidden="true"
        className=" pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-sky-500/[0.08] blur-[120px] rounded-full"
      />
      <div className="relative z-10 flex flex-col">
        <Hero />
        <Benefits features={features} />
        <RolesSection />
        <HowItWorks steps={steps} />
        <FAQ faqs={faqs} />
      </div>
    </div>
  );
};