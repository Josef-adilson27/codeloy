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
