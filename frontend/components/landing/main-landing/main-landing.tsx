import React from "react";
import { Hero } from "./hero";
import { Stats } from "./stats";
import { RolesSection } from "./roles-section";
import HowItWorks from "../shared/HowItworks";
import { Testimonials } from "./testimonials";
import FAQ from "../shared/FAQ";
import { faqs, features } from "./const";
import { Benefits } from "../shared/Benefits";
import { steps } from "../teamlead-landing/consts";


export const MainLanding = () => {
  return (
    <div className="flex flex-col  gap-30">
          <div className="absolute inset-0 bg-gradient-to-b from-sky-600/5 via-transparent to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
      <Hero />
      {/* <Stats /> */}
      <Benefits features={features} />
      <RolesSection />
      <HowItWorks steps={steps} />
      {/* <Testimonials /> */}
      <FAQ faqs={faqs} />
    </div>
  );
};