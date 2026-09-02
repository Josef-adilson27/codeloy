import { MOCK_VACANCY } from "@/components/for_employer_role/vacancies/VacancyCard";
import { VacancyCardList } from "@/components/vacancies/VacancyCardList";

const vacancies1 = [MOCK_VACANCY,MOCK_VACANCY]
const Page = () => {
  return (
    <div className="px-10 mb-12 flex flex-col gap-5">
      <h1 className="text-4xl">Все вакансии</h1>
      <VacancyCardList vacancies={vacancies1} />
    </div>
  );
};

export default Page;
