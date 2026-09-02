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