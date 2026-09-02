import React from "react";
import EmployerHero from "./employer-hero";
import EmployersWhy from "./employers-why";
import EmployersHowItWorks from "./employers-how-it-works";
import EmployerProfilePreview from "./employer-profile-preview";
import EmployersPricing from "./employers-pricing";
import EmployersCta from "./employers-cta";

export const MainEmpoyerLanding = () => {
  return (
    <div className="flex flex-col py-[50px] px-5">
      <EmployerHero />
      <EmployersWhy />
      <EmployersHowItWorks />
      <EmployerProfilePreview />
      <EmployersPricing />
      <EmployersCta />
    </div>
  );
};