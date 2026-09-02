import { Vacancy } from "@/types/vacancy";

import { VacancyCard } from "./VacancyCard";




export const VacancyCardList = ({ vacancies }: { vacancies: Vacancy[]}) => {
  return (
    <div className="space-y-4">
      {vacancies.map((vacancy, index) => (
        <VacancyCard key={vacancy.id || index} vacancy={vacancy} />
      ))}
    </div>
  );
};