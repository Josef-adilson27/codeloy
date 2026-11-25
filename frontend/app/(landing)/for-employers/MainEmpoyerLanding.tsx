import React from "react";
import EmployerHero from "./EmployerHero";
import EmployersWhy from "./EmployersWhy";
import EmployersHowItWorks from "./EmployersHowItWorks";
import EmployerProfilePreview from "./EmployerProfilePreview";
import EmployersPricing from "./EmployersPricing";
import EmployersCta from "./EmployersCta";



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