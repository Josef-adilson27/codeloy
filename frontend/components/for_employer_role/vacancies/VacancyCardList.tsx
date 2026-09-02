import { Vacancy } from "@/types/vacancy";
import { MOCK_VACANCY,VacancyCard } from "./VacancyCard";

export const AllVacancyCardList = ({ vacancies = [MOCK_VACANCY, MOCK_VACANCY] }: { vacancies?: Vacancy[] }) => {
  return (
    <div className="space-y-4">
      {vacancies.map((vacancy, index) => (
        <VacancyCard key={ index} vacancy={vacancy} />
      ))}
    </div>
  );
};


export const MyVacancyCardList = ({ vacancies = [MOCK_VACANCY, MOCK_VACANCY] }: { vacancies?: Vacancy[] }) => {
  return (
    <div className="space-y-4">
      {vacancies.map((vacancy, index) => (
        <VacancyCard key={ index} vacancy={vacancy} />
      ))}
    </div>
  );
};